import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import defaultResume from "../data/defaultResume";


const ResumeContext = createContext(null);
const HISTORY_LIMIT = 100;

const clone = (value) => {
  if (typeof structuredClone === "function") return structuredClone(value);
  return JSON.parse(JSON.stringify(value));
};

// Store only explicit user edits. Each template owns its own default design.
const createInitialDesigns = () => ({});

const createSnapshot = (resume, designs, selectedTemplate) => ({
  resume: clone(resume),
  designs: clone(designs),
  selectedTemplate,
});

export function ResumeProvider({ children }) {
  const [resume, setResumeState] = useState(() => clone(defaultResume));
  const [selectedTemplateState, setSelectedTemplateState] = useState("pro");
  const [templateDesigns, setTemplateDesigns] = useState(createInitialDesigns);
  const [templateDefaults, setTemplateDefaults] = useState({});
  const [history, setHistory] = useState([]);
  const [future, setFuture] = useState([]);
  const stateRef = useRef(null);

  // Defaults are registered by each template itself. User edits override them.
  const design = {
    ...(templateDefaults[selectedTemplateState] || {}),
    ...(templateDesigns[selectedTemplateState] || {}),
  };

  const registerTemplateDefaults = useCallback((templateKey, defaults) => {
    if (typeof templateKey !== "string" || !templateKey.trim()) return;
    if (!defaults || typeof defaults !== "object") return;
    setTemplateDefaults((previous) => {
      if (previous[templateKey] === defaults) return previous;
      return { ...previous, [templateKey]: defaults };
    });
  }, []);

  stateRef.current = {
    resume,
    templateDesigns,
    selectedTemplate: selectedTemplateState,
  };

  const saveToHistory = useCallback(() => {
    const current = stateRef.current;
    if (!current) return;
    const snapshot = createSnapshot(
      current.resume,
      current.templateDesigns,
      current.selectedTemplate
    );
    setHistory((previous) => [...previous, snapshot].slice(-HISTORY_LIMIT));
    setFuture([]);
  }, []);

  const setResume = useCallback(
    (valueOrUpdater) => {
      saveToHistory();
      setResumeState((previous) =>
        typeof valueOrUpdater === "function"
          ? valueOrUpdater(previous)
          : valueOrUpdater
      );
    },
    [saveToHistory]
  );

  const setDesign = useCallback(
    (valueOrUpdater) => {
      saveToHistory();
      const currentTemplate = stateRef.current.selectedTemplate;
      setTemplateDesigns((previous) => {
        const currentDesign = previous[currentTemplate] || {};
        const nextDesign =
          typeof valueOrUpdater === "function"
            ? valueOrUpdater(currentDesign)
            : valueOrUpdater;
        return {
          ...previous,
          [currentTemplate]: nextDesign || {},
        };
      });
    },
    [saveToHistory]
  );

  const setSelectedTemplate = useCallback((valueOrUpdater) => {
    setSelectedTemplateState((previous) => {
      const next =
        typeof valueOrUpdater === "function"
          ? valueOrUpdater(previous)
          : valueOrUpdater;
      if (next === previous) return previous;
      if (typeof next !== "string" || !next.trim()) return previous;
      return next;
    });
  }, []);

  const undo = useCallback(() => {
    const current = stateRef.current;
    if (!current || history.length === 0) return;
    const previousSnapshot = history[history.length - 1];
    const currentSnapshot = createSnapshot(
      current.resume,
      current.templateDesigns,
      current.selectedTemplate
    );
    setFuture((previous) => [...previous, currentSnapshot]);
    setHistory((previous) => previous.slice(0, -1));
    setResumeState(clone(previousSnapshot.resume));
    setTemplateDesigns(clone(previousSnapshot.designs));
    setSelectedTemplateState(previousSnapshot.selectedTemplate);
  }, [history]);

  const redo = useCallback(() => {
    if (future.length === 0) return;
    const current = stateRef.current;
    const nextSnapshot = future[future.length - 1];
    const currentSnapshot = createSnapshot(
      current.resume,
      current.templateDesigns,
      current.selectedTemplate
    );
    setHistory((previous) => [...previous, currentSnapshot].slice(-HISTORY_LIMIT));
    setFuture((previous) => previous.slice(0, -1));
    setResumeState(clone(nextSnapshot.resume));
    setTemplateDesigns(clone(nextSnapshot.designs));
    setSelectedTemplateState(nextSnapshot.selectedTemplate);
  }, [future]);

  const canUndo = history.length > 0;
  const canRedo = future.length > 0;

  const updatePersonal = useCallback(
    (field, value) => {
      saveToHistory();
      setResumeState((previous) => ({
        ...previous,
        personal: { ...previous.personal, [field]: value },
      }));
    },
    [saveToHistory]
  );

  const updateProfile = useCallback(
    (value) => {
      saveToHistory();
      setResumeState((previous) => ({ ...previous, profile: value }));
    },
    [saveToHistory]
  );

  const addItem = useCallback(
    (section, item) => {
      saveToHistory();
      setResumeState((previous) => ({
        ...previous,
        [section]: [
          ...(Array.isArray(previous[section]) ? previous[section] : []),
          item,
        ],
      }));
    },
    [saveToHistory]
  );

  const removeItem = useCallback(
    (section, index) => {
      saveToHistory();
      setResumeState((previous) => ({
        ...previous,
        [section]: Array.isArray(previous[section])
          ? previous[section].filter((_, itemIndex) => itemIndex !== index)
          : [],
      }));
    },
    [saveToHistory]
  );

  const updateItemField = useCallback(
    (section, id, field, value) => {
      saveToHistory();
      setResumeState((previous) => ({
        ...previous,
        [section]: Array.isArray(previous[section])
          ? previous[section].map((item) => {
              const matches = item.id === id || item._id === id;
              return matches ? { ...item, [field]: value } : item;
            })
          : [],
      }));
    },
    [saveToHistory]
  );

  const updateDesign = useCallback(
    (field, value) => {
      saveToHistory();
      const currentTemplate = stateRef.current.selectedTemplate;
      setTemplateDesigns((previous) => ({
        ...previous,
        [currentTemplate]: {
          ...(previous[currentTemplate] || {}),
          [field]: value,
        },
      }));
    },
    [saveToHistory]
  );

  const resetDesign = useCallback(() => {
    saveToHistory();
    const currentTemplate = stateRef.current.selectedTemplate;
    setTemplateDesigns((previous) => {
      const next = { ...previous };
      delete next[currentTemplate];
      return next;
    });
  }, [saveToHistory]);

  const value = useMemo(
    () => ({
      resume,
      setResume,
      updatePersonal,
      updateProfile,
      addItem,
      removeItem,
      updateItemField,
      selectedTemplate: selectedTemplateState,
      setSelectedTemplate,
      design,
      setDesign,
      registerTemplateDefaults,
      updateDesign,
      resetDesign,
      templateDesigns,
      undo,
      redo,
      canUndo,
      canRedo,
    }),
    [
      resume,
      setResume,
      updatePersonal,
      updateProfile,
      addItem,
      removeItem,
      updateItemField,
      selectedTemplateState,
      setSelectedTemplate,
      design,
      setDesign,
      registerTemplateDefaults,
      updateDesign,
      resetDesign,
      templateDesigns,
      undo,
      redo,
      canUndo,
      canRedo,
    ]
  );

  return (
    <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>
  );
}

export function useResume() {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error("useResume must be used inside ResumeProvider");
  }
  return context;
}

/**
 * Returns the correct design for a specific template.
 * Each template keeps its own defaults and user customizations.
 */
export function useTemplateDesign(templateKey, templateDefaults) {
  const {
    templateDesigns,
    registerTemplateDefaults,
  } = useResume();

  useEffect(() => {
    registerTemplateDefaults(templateKey, templateDefaults);
  }, [templateKey, templateDefaults, registerTemplateDefaults]);

  return useMemo(
    () => ({
      ...templateDefaults,
      ...(templateDesigns?.[templateKey] || {}),
    }),
    [templateKey, templateDefaults, templateDesigns]
  );
}



/*
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import defaultResume from "../data/defaultResume";

const ResumeContext = createContext(null);
const HISTORY_LIMIT = 100;

const clone = (value) => {
  if (typeof structuredClone === "function") return structuredClone(value);
  return JSON.parse(JSON.stringify(value));
};

// Store only explicit user edits. Each template owns its own default design.
const createInitialDesigns = () => ({});

const createSnapshot = (resume, designs, selectedTemplate) => ({
  resume: clone(resume),
  designs: clone(designs),
  selectedTemplate,
});

export function ResumeProvider({ children }) {
  const [resume, setResumeState] = useState(() => clone(defaultResume));
  const [selectedTemplateState, setSelectedTemplateState] = useState("pro");
  const [templateDesigns, setTemplateDesigns] = useState(createInitialDesigns);
  const [history, setHistory] = useState([]);
  const [future, setFuture] = useState([]);
  const stateRef = useRef(null);

  // This is intentionally only the selected template's saved overrides.
  const design = templateDesigns[selectedTemplateState] || {};

  stateRef.current = {
    resume,
    templateDesigns,
    selectedTemplate: selectedTemplateState,
  };

  const saveToHistory = useCallback(() => {
    const current = stateRef.current;
    if (!current) return;
    const snapshot = createSnapshot(
      current.resume,
      current.templateDesigns,
      current.selectedTemplate
    );
    setHistory((previous) => [...previous, snapshot].slice(-HISTORY_LIMIT));
    setFuture([]);
  }, []);

  const setResume = useCallback(
    (valueOrUpdater) => {
      saveToHistory();
      setResumeState((previous) =>
        typeof valueOrUpdater === "function"
          ? valueOrUpdater(previous)
          : valueOrUpdater
      );
    },
    [saveToHistory]
  );

  const setDesign = useCallback(
    (valueOrUpdater) => {
      saveToHistory();
      const currentTemplate = stateRef.current.selectedTemplate;
      setTemplateDesigns((previous) => {
        const currentDesign = previous[currentTemplate] || {};
        const nextDesign =
          typeof valueOrUpdater === "function"
            ? valueOrUpdater(currentDesign)
            : valueOrUpdater;
        return {
          ...previous,
          [currentTemplate]: nextDesign || {},
        };
      });
    },
    [saveToHistory]
  );

  const setSelectedTemplate = useCallback((valueOrUpdater) => {
    setSelectedTemplateState((previous) => {
      const next =
        typeof valueOrUpdater === "function"
          ? valueOrUpdater(previous)
          : valueOrUpdater;
      if (next === previous) return previous;
      if (typeof next !== "string" || !next.trim()) return previous;
      return next;
    });
  }, []);

  const undo = useCallback(() => {
    const current = stateRef.current;
    if (!current || history.length === 0) return;
    const previousSnapshot = history[history.length - 1];
    const currentSnapshot = createSnapshot(
      current.resume,
      current.templateDesigns,
      current.selectedTemplate
    );
    setFuture((previous) => [...previous, currentSnapshot]);
    setHistory((previous) => previous.slice(0, -1));
    setResumeState(clone(previousSnapshot.resume));
    setTemplateDesigns(clone(previousSnapshot.designs));
    setSelectedTemplateState(previousSnapshot.selectedTemplate);
  }, [history]);

  const redo = useCallback(() => {
    if (future.length === 0) return;
    const current = stateRef.current;
    const nextSnapshot = future[future.length - 1];
    const currentSnapshot = createSnapshot(
      current.resume,
      current.templateDesigns,
      current.selectedTemplate
    );
    setHistory((previous) => [...previous, currentSnapshot].slice(-HISTORY_LIMIT));
    setFuture((previous) => previous.slice(0, -1));
    setResumeState(clone(nextSnapshot.resume));
    setTemplateDesigns(clone(nextSnapshot.designs));
    setSelectedTemplateState(nextSnapshot.selectedTemplate);
  }, [future]);

  const canUndo = history.length > 0;
  const canRedo = future.length > 0;

  const updatePersonal = useCallback(
    (field, value) => {
      saveToHistory();
      setResumeState((previous) => ({
        ...previous,
        personal: { ...previous.personal, [field]: value },
      }));
    },
    [saveToHistory]
  );

  const updateProfile = useCallback(
    (value) => {
      saveToHistory();
      setResumeState((previous) => ({ ...previous, profile: value }));
    },
    [saveToHistory]
  );

  const addItem = useCallback(
    (section, item) => {
      saveToHistory();
      setResumeState((previous) => ({
        ...previous,
        [section]: [
          ...(Array.isArray(previous[section]) ? previous[section] : []),
          item,
        ],
      }));
    },
    [saveToHistory]
  );

  const removeItem = useCallback(
    (section, index) => {
      saveToHistory();
      setResumeState((previous) => ({
        ...previous,
        [section]: Array.isArray(previous[section])
          ? previous[section].filter((_, itemIndex) => itemIndex !== index)
          : [],
      }));
    },
    [saveToHistory]
  );

  const updateItemField = useCallback(
    (section, id, field, value) => {
      saveToHistory();
      setResumeState((previous) => ({
        ...previous,
        [section]: Array.isArray(previous[section])
          ? previous[section].map((item) => {
              const matches = item.id === id || item._id === id;
              return matches ? { ...item, [field]: value } : item;
            })
          : [],
      }));
    },
    [saveToHistory]
  );

  const updateDesign = useCallback(
    (field, value) => {
      saveToHistory();
      const currentTemplate = stateRef.current.selectedTemplate;
      setTemplateDesigns((previous) => ({
        ...previous,
        [currentTemplate]: {
          ...(previous[currentTemplate] || {}),
          [field]: value,
        },
      }));
    },
    [saveToHistory]
  );

  const resetDesign = useCallback(() => {
    saveToHistory();
    const currentTemplate = stateRef.current.selectedTemplate;
    setTemplateDesigns((previous) => {
      const next = { ...previous };
      delete next[currentTemplate];
      return next;
    });
  }, [saveToHistory]);

  const value = useMemo(
    () => ({
      resume,
      setResume,
      updatePersonal,
      updateProfile,
      addItem,
      removeItem,
      updateItemField,
      selectedTemplate: selectedTemplateState,
      setSelectedTemplate,
      design,
      setDesign,
      updateDesign,
      resetDesign,
      templateDesigns,
      undo,
      redo,
      canUndo,
      canRedo,
    }),
    [
      resume,
      setResume,
      updatePersonal,
      updateProfile,
      addItem,
      removeItem,
      updateItemField,
      selectedTemplateState,
      setSelectedTemplate,
      design,
      setDesign,
      updateDesign,
      resetDesign,
      templateDesigns,
      undo,
      redo,
      canUndo,
      canRedo,
    ]
  );

  return (
    <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>
  );
}

export function useResume() {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error("useResume must be used inside ResumeProvider");
  }
  return context;
}


*/






/*

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";

import defaultResume from "../data/defaultResume";

const ResumeContext = createContext(null);

const HISTORY_LIMIT = 100;

 

// No shared defaultDesign in ResumeContext.
// The context stores only design overrides for each template.

const clone = (value) => {
  if (typeof structuredClone === "function") {
    return structuredClone(value);
  }

  return JSON.parse(JSON.stringify(value));
};

const createSnapshot = (resume, templateDesigns, selectedTemplate) => ({
  resume: clone(resume),
  templateDesigns: clone(templateDesigns),
  selectedTemplate,
});

export function ResumeProvider({ children }) {
  const [resume, setResumeState] = useState(() =>
    clone(defaultResume)
  );

  const [selectedTemplateState, setSelectedTemplateState] =
    useState("pro");

  // Each template stores only its own customized design values.
  // Defaults belong to the individual templates, not this context.
  const [templateDesigns, setTemplateDesigns] = useState({});

  const [history, setHistory] = useState([]);
  const [future, setFuture] = useState([]);

  const stateRef = useRef(null);

  const design = templateDesigns[selectedTemplateState] || {};


  stateRef.current = {
    resume,
    templateDesigns,
    selectedTemplate: selectedTemplateState,
  };

  const saveToHistory = useCallback(() => {
    const current = stateRef.current;

    if (!current) return;

    const snapshot = createSnapshot(
      current.resume,
      current.templateDesigns,
      current.selectedTemplate
    );

    setHistory((previous) =>
      [...previous, snapshot].slice(-HISTORY_LIMIT)
    );

    setFuture([]);
  }, []);

  // RESUME DATA
  const setResume = useCallback(
    (valueOrUpdater) => {
      saveToHistory();

      setResumeState((previous) => {
        return typeof valueOrUpdater === "function"
          ? valueOrUpdater(previous)
          : valueOrUpdater;
      });
    },
    [saveToHistory]
  );

  // UPDATE CURRENT TEMPLATE DESIGN
  const setDesign = useCallback(
    (valueOrUpdater) => {
      saveToHistory();

      const currentTemplate =
        stateRef.current.selectedTemplate;

      setTemplateDesigns((previous) => {
        const currentDesign = previous[currentTemplate] || {};

        const nextDesign =
          typeof valueOrUpdater === "function"
            ? valueOrUpdater(currentDesign)
            : valueOrUpdater;

        return {
          ...previous,
          [currentTemplate]: nextDesign || {},
        };
      });
    },
    [saveToHistory]
  );

  // SELECT TEMPLATE
  const setSelectedTemplate = useCallback((valueOrUpdater) => {
    setSelectedTemplateState((previous) => {
      const next =
        typeof valueOrUpdater === "function"
          ? valueOrUpdater(previous)
          : valueOrUpdater;

      if (next === previous) {
        return previous;
      }

      if (typeof next !== "string" || !next.trim()) {
        return previous;
      }

      return next;
    });
  }, []);

  // UNDO
  const undo = useCallback(() => {
    if (history.length === 0) return;

    const current = stateRef.current;
    const previousSnapshot = history[history.length - 1];

    const currentSnapshot = createSnapshot(
      current.resume,
      current.templateDesigns,
      current.selectedTemplate
    );

    setFuture((previous) => [
      ...previous,
      currentSnapshot,
    ]);

    setHistory((previous) => previous.slice(0, -1));

    setResumeState(clone(previousSnapshot.resume));
    setTemplateDesigns(clone(previousSnapshot.templateDesigns));
    setSelectedTemplateState(previousSnapshot.selectedTemplate);
  }, [history]);

  // REDO
  const redo = useCallback(() => {
    if (future.length === 0) return;

    const current = stateRef.current;
    const nextSnapshot = future[future.length - 1];

    const currentSnapshot = createSnapshot(
      current.resume,
      current.templateDesigns,
      current.selectedTemplate
    );

    setHistory((previous) => [
      ...previous,
      currentSnapshot,
    ]);

    setFuture((previous) => previous.slice(0, -1));

    setResumeState(clone(nextSnapshot.resume));
    setTemplateDesigns(clone(nextSnapshot.templateDesigns));
    setSelectedTemplateState(nextSnapshot.selectedTemplate);
  }, [future]);

  const canUndo = history.length > 0;
  const canRedo = future.length > 0;

  // PERSONAL
  const updatePersonal = useCallback(
    (field, value) => {
      saveToHistory();

      setResumeState((previous) => ({
        ...previous,
        personal: {
          ...previous.personal,
          [field]: value,
        },
      }));
    },
    [saveToHistory]
  );

  // PROFILE
  const updateProfile = useCallback(
    (value) => {
      saveToHistory();

      setResumeState((previous) => ({
        ...previous,
        profile: value,
      }));
    },
    [saveToHistory]
  );

  // ADD ITEM
  const addItem = useCallback(
    (section, item) => {
      saveToHistory();

      setResumeState((previous) => ({
        ...previous,
        [section]: [
          ...(Array.isArray(previous[section])
            ? previous[section]
            : []),
          item,
        ],
      }));
    },
    [saveToHistory]
  );

  // REMOVE ITEM
  const removeItem = useCallback(
    (section, index) => {
      saveToHistory();

      setResumeState((previous) => ({
        ...previous,
        [section]: Array.isArray(previous[section])
          ? previous[section].filter(
              (_, itemIndex) => itemIndex !== index
            )
          : [],
      }));
    },
    [saveToHistory]
  );

  // UPDATE ITEM FIELD
  // Supports both item.id and item._id.
  const updateItemField = useCallback(
    (section, id, field, value) => {
      saveToHistory();

      setResumeState((previous) => ({
        ...previous,
        [section]: Array.isArray(previous[section])
          ? previous[section].map((item) => {
              const matches =
                item.id === id || item._id === id;

              return matches
                ? {
                    ...item,
                    [field]: value,
                  }
                : item;
            })
          : [],
      }));
    },
    [saveToHistory]
  );

  // UPDATE ONE FIELD IN THE CURRENT TEMPLATE'S DESIGN
  const updateDesign = useCallback(
    (field, value) => {
      saveToHistory();

      const currentTemplate =
        stateRef.current.selectedTemplate;

      setTemplateDesigns((previous) => ({
        ...previous,
        [currentTemplate]: {
          ...(previous[currentTemplate] || {}),
          [field]: value,
        },
      }));
    },
    [saveToHistory]
  );

  // RESET ONLY THE CURRENT TEMPLATE'S OVERRIDES.
  // Its own template defaults will be used by the template itself.
  const resetDesign = useCallback(() => {
    saveToHistory();

    const currentTemplate =
      stateRef.current.selectedTemplate;

    setTemplateDesigns((previous) => {
      const next = { ...previous };
      delete next[currentTemplate];
      return next;
    });
  }, [saveToHistory]);

  const value = useMemo(
    () => ({
      resume,
      setResume,

      updatePersonal,
      updateProfile,

      addItem,
      removeItem,
      updateItemField,

      selectedTemplate: selectedTemplateState,
      setSelectedTemplate,

      design,
      setDesign,
      updateDesign,
      resetDesign,

      // Per-template customized values only.
      templateDesigns,

      undo,
      redo,
      canUndo,
      canRedo,
    }),
    [
      resume,
      setResume,
      updatePersonal,
      updateProfile,
      addItem,
      removeItem,
      updateItemField,
      selectedTemplateState,
      setSelectedTemplate,
      design,
      setDesign,
      updateDesign,
      resetDesign,
      templateDesigns,
      undo,
      redo,
      canUndo,
      canRedo,
    ]
  );

  return (
    <ResumeContext.Provider value={value}>
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const context = useContext(ResumeContext);

  if (!context) {
    throw new Error(
      "useResume must be used inside ResumeProvider"
    );
  }

  return context;
}
*/











































































 
/*

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";

import defaultResume from "../data/defaultResume";

const ResumeContext = createContext(null);

const HISTORY_LIMIT = 100;
 
const defaultDesign = {
  // COLORS
  sidebarBackground: "#0c6aee",
  mainBackground: "#ffffff",
  headerBackground: "#ffffff",
  primaryColor: "#2563eb",
  nameColor: "#111827",
  headingColor: "#111827",
  subheadingColor: "#374151",
  textColor: "#4b5563",
  linkColor: "#2563eb",
  dividerColor: "#d1d5db",
  sidebarTextColor: "#ffffff",

  // TYPOGRAPHY
  fontFamily: "Arial",
  baseFontSize: 10,

  nameFontSize: 32,
  jobTitleFontSize: 10,

  sectionTitleFontSize: 12,
  headingFontSize: 11.5,
  subheadingFontSize: 9.5,
  textFontSize: 9.3,

  dateFontSize: 8.5,
  locationFontSize: 8.5,
  linkFontSize: 8.5,

  sidebarTextFontSize: 10.5,
  profileFontSize: 10.5,
  contactFontSize: 10,
  languageFontSize: 10.5,
  interestFontSize: 10.5,

  skillFontSize: 9.5,
  skillPercentageFontSize: 8,

  // LAYOUT
  pageSize: "A4",
  layout: "single",

  // SECTIONS
  showDividers: true,
  uppercaseTitles: true,
  sectionTitleAlign: "left",

  sectionTitleStyle: "accent",
  sectionTitleWeight: 700,
  sectionTitleLetterSpacing: 1.8,

  sectionDividerWidth: 40,
  sectionDividerThickness: 2,

  sectionSpacing: 29,
  sectionTitleSpacing: 19,
  entrySpacing: 20,

  // TIMELINE
  showTimeline: true,
  showTimelineDots: true,
  showItemDividers: true,

  // HEADER
  headerAlign: "left",

  // SKILLS
  skillStyle: "bars",

  // PHOTO
  showPhoto: true,
  photoStyle: "circle",
  photoSize: 145,
  photoBorderWidth: 3,
  photoBorderStyle: "solid",
  photoBorderColor: "#ffffff",
  photoObjectFit: "cover",
  photoScale: 100,
  photoRotation: 0,
  photoOpacity: 100,
  photoShadow: "none",
  photoMargin: 25,

  // ICONS
  showIcons: true,
};
 

const clone = (value) => {
  if (typeof structuredClone === "function") {
    return structuredClone(value);
  }

  return JSON.parse(JSON.stringify(value));
};

const createInitialDesigns = () => ({
  pro: clone(defaultDesign),
});

const createSnapshot = (resume, designs, selectedTemplate) => ({
  resume: clone(resume),
  designs: clone(designs),
  selectedTemplate,
});

export function ResumeProvider({ children }) {
  const [resume, setResumeState] = useState(() =>
    clone(defaultResume)
  );

  const [selectedTemplateState, setSelectedTemplateState] =
    useState("pro");

  // Every template has its own design configuration.
  const [templateDesigns, setTemplateDesigns] = useState(
    createInitialDesigns
  );

  const [history, setHistory] = useState([]);
  const [future, setFuture] = useState([]);

  // Keep the latest state available to stable callbacks.
  const stateRef = useRef(null);

  const design =
    templateDesigns[selectedTemplateState] ||
    defaultDesign;

  stateRef.current = {
    resume,
    templateDesigns,
    selectedTemplate: selectedTemplateState,
  };

  const saveToHistory = useCallback(() => {
    const current = stateRef.current;

    const snapshot = createSnapshot(
      current.resume,
      current.templateDesigns,
      current.selectedTemplate
    );

    setHistory((previous) =>
      [...previous, snapshot].slice(-HISTORY_LIMIT)
    );

    setFuture([]);
  }, []);

  // Keep compatibility with components using setResume.
  const setResume = useCallback((valueOrUpdater) => {
    saveToHistory();

    setResumeState((previous) => {
      const next =
        typeof valueOrUpdater === "function"
          ? valueOrUpdater(previous)
          : valueOrUpdater;

      return next;
    });
  }, [saveToHistory]);

  // Keep compatibility with components using setDesign.
  const setDesign = useCallback((valueOrUpdater) => {
    saveToHistory();

    const currentTemplate =
      stateRef.current.selectedTemplate;

    setTemplateDesigns((previous) => {
      const currentDesign =
        previous[currentTemplate] || defaultDesign;

      const nextDesign =
        typeof valueOrUpdater === "function"
          ? valueOrUpdater(currentDesign)
          : valueOrUpdater;

      return {
        ...previous,
        [currentTemplate]: nextDesign,
      };
    });
  }, [saveToHistory]);

  // Each template remembers its own design settings.
  const setSelectedTemplate = useCallback((valueOrUpdater) => {
    setSelectedTemplateState((previous) => {
      const next =
        typeof valueOrUpdater === "function"
          ? valueOrUpdater(previous)
          : valueOrUpdater;

      if (next === previous) {
        return previous;
      }

      if (typeof next !== "string" || !next.trim()) {
        return previous;
      }

      return next;
    });
  }, []);

  // UNDO
  const undo = useCallback(() => {
    const current = stateRef.current;

    if (history.length === 0) {
      return;
    }

    const previousSnapshot = history[history.length - 1];

    const currentSnapshot = createSnapshot(
      current.resume,
      current.templateDesigns,
      current.selectedTemplate
    );

    setFuture((previous) => [
      ...previous,
      currentSnapshot,
    ]);

    setHistory((previous) => previous.slice(0, -1));

    setResumeState(clone(previousSnapshot.resume));
    setTemplateDesigns(clone(previousSnapshot.designs));
    setSelectedTemplateState(previousSnapshot.selectedTemplate);
  }, [history]);

  // REDO
  const redo = useCallback(() => {
    if (future.length === 0) {
      return;
    }

    const current = stateRef.current;
    const nextSnapshot = future[future.length - 1];

    const currentSnapshot = createSnapshot(
      current.resume,
      current.templateDesigns,
      current.selectedTemplate
    );

    setHistory((previous) => [
      ...previous,
      currentSnapshot,
    ]);

    setFuture((previous) => previous.slice(0, -1));

    setResumeState(clone(nextSnapshot.resume));
    setTemplateDesigns(clone(nextSnapshot.designs));
    setSelectedTemplateState(nextSnapshot.selectedTemplate);
  }, [future]);

  const canUndo = history.length > 0;
  const canRedo = future.length > 0;

  // PERSONAL
  const updatePersonal = useCallback((field, value) => {
    saveToHistory();

    setResumeState((previous) => ({
      ...previous,
      personal: {
        ...previous.personal,
        [field]: value,
      },
    }));
  }, [saveToHistory]);

  // PROFILE
  const updateProfile = useCallback((value) => {
    saveToHistory();

    setResumeState((previous) => ({
      ...previous,
      profile: value,
    }));
  }, [saveToHistory]);

  // ADD ITEM
  const addItem = useCallback((section, item) => {
    saveToHistory();

    setResumeState((previous) => ({
      ...previous,
      [section]: [
        ...(Array.isArray(previous[section])
          ? previous[section]
          : []),
        item,
      ],
    }));
  }, [saveToHistory]);

  // REMOVE ITEM
  const removeItem = useCallback((section, index) => {
    saveToHistory();

    setResumeState((previous) => ({
      ...previous,
      [section]: Array.isArray(previous[section])
        ? previous[section].filter(
            (_, itemIndex) => itemIndex !== index
          )
        : [],
    }));
  }, [saveToHistory]);

  // UPDATE ITEM FIELD
  // Supports both item.id and item._id.
  const updateItemField = useCallback(
    (section, id, field, value) => {
      saveToHistory();

      setResumeState((previous) => ({
        ...previous,
        [section]: Array.isArray(previous[section])
          ? previous[section].map((item) => {
              const matches =
                item.id === id || item._id === id;

              return matches
                ? {
                    ...item,
                    [field]: value,
                  }
                : item;
            })
          : [],
      }));
    },
    [saveToHistory]
  );

  // UPDATE CURRENT TEMPLATE DESIGN
  const updateDesign = useCallback(
    (field, value) => {
      saveToHistory();

      const currentTemplate =
        stateRef.current.selectedTemplate;

      setTemplateDesigns((previous) => ({
        ...previous,
        [currentTemplate]: {
          ...(previous[currentTemplate] || defaultDesign),
          [field]: value,
        },
      }));
    },
    [saveToHistory]
  );

  // RESET ONLY THE CURRENT TEMPLATE DESIGN
  const resetDesign = useCallback(() => {
    saveToHistory();

    const currentTemplate =
      stateRef.current.selectedTemplate;

    setTemplateDesigns((previous) => ({
      ...previous,
      [currentTemplate]: clone(defaultDesign),
    }));
  }, [saveToHistory]);

  const value = useMemo(
    () => ({
      resume,
      setResume,

      updatePersonal,
      updateProfile,

      addItem,
      removeItem,
      updateItemField,

      selectedTemplate: selectedTemplateState,
      setSelectedTemplate,

      design,
      setDesign,
      updateDesign,
      resetDesign,

      // Available if another component needs every template's settings.
      templateDesigns,

      undo,
      redo,
      canUndo,
      canRedo,
    }),
    [
      resume,
      setResume,
      updatePersonal,
      updateProfile,
      addItem,
      removeItem,
      updateItemField,
      selectedTemplateState,
      setSelectedTemplate,
      design,
      setDesign,
      updateDesign,
      resetDesign,
      templateDesigns,
      undo,
      redo,
      canUndo,
      canRedo,
    ]
  );

  return (
    <ResumeContext.Provider value={value}>
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const context = useContext(ResumeContext);

  if (!context) {
    throw new Error(
      "useResume must be used inside ResumeProvider"
    );
  }

  return context;
}
 
 */