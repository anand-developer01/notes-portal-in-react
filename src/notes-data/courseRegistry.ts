type NoteTopic = {
  id?: number;
  title?: string;
  section?: string;
  note?: Array<{
    text1?: string;
    code1?: string;
  }>;
};

type CourseModule = {
  key: string;
  label: string;
  topics: NoteTopic[];
};

function normalizeLabel(fileName: string) {
  return fileName
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase())
    .replace(/\.Js$/i, "")
    .replace(/ Js$/i, "");
}

const modules = import.meta.glob("./*.js", { eager: true }) as Record<
  string,
  Record<string, unknown>
>;

export const courseMenus: CourseModule[] = Object.entries(modules)
  .flatMap(([path, module]) => {
    const fileName = path.replace(/^\.\//, "").replace(/\.js$/, "");

    const candidates = Object.values(module).flatMap((candidate) => {
      if (Array.isArray(candidate)) return [candidate];

      if (candidate && typeof candidate === "object") {
        return Object.values(candidate).filter(Array.isArray);
      }

      return [];
    });

    const notesArray = candidates.find(
      (candidate): candidate is NoteTopic[] =>
        candidate.length > 0 &&
        candidate.every(
          (item) =>
            item &&
            typeof item === "object" &&
            ("title" in item || "section" in item || "note" in item)
        )
    ) as NoteTopic[] | undefined;

    if (!notesArray) {
      return [];
    }

    return [
      {
        key: fileName,
        label: normalizeLabel(fileName),
        topics: notesArray,
      },
    ];
  })
  .sort((a, b) => a.label.localeCompare(b.label));
