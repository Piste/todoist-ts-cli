import type {
  GetTasksArgs,
  GetProjectsArgs,
  GetSectionsArgs,
  GetLabelsArgs,
  GetTasksByFilterArgs,
  Task,
  Project,
  Section,
  Label,
} from "@doist/todoist-api-typescript";

type PaginatedApi = {
  getTasks(args?: GetTasksArgs): Promise<{ results: Task[]; nextCursor: string | null }>;
  getProjects(args?: GetProjectsArgs): Promise<{ results: Project[]; nextCursor: string | null }>;
  getSections(args?: GetSectionsArgs): Promise<{ results: Section[]; nextCursor: string | null }>;
  getLabels(args?: GetLabelsArgs): Promise<{ results: Label[]; nextCursor: string | null }>;
  getTasksByFilter(args: GetTasksByFilterArgs): Promise<{ results: Task[]; nextCursor: string | null }>;
};

export async function getAllTasks(
  api: Pick<PaginatedApi, "getTasks">,
  args?: GetTasksArgs
): Promise<Task[]> {
  const items: Task[] = [];
  let cursor: string | null = null;
  do {
    const response = await api.getTasks({ ...(args ?? {}), ...(cursor ? { cursor } : {}) });
    items.push(...response.results);
    cursor = response.nextCursor;
  } while (cursor);
  return items;
}

export async function getAllProjects(
  api: Pick<PaginatedApi, "getProjects">,
  args?: GetProjectsArgs
): Promise<Project[]> {
  const items: Project[] = [];
  let cursor: string | null = null;
  do {
    const response = await api.getProjects({ ...(args ?? {}), ...(cursor ? { cursor } : {}) });
    items.push(...response.results);
    cursor = response.nextCursor;
  } while (cursor);
  return items;
}

export async function getAllSections(
  api: Pick<PaginatedApi, "getSections">,
  args?: GetSectionsArgs
): Promise<Section[]> {
  const items: Section[] = [];
  let cursor: string | null = null;
  do {
    const response = await api.getSections({ ...(args ?? {}), ...(cursor ? { cursor } : {}) });
    items.push(...response.results);
    cursor = response.nextCursor;
  } while (cursor);
  return items;
}

export async function getAllLabels(
  api: Pick<PaginatedApi, "getLabels">,
  args?: GetLabelsArgs
): Promise<Label[]> {
  const items: Label[] = [];
  let cursor: string | null = null;
  do {
    const response = await api.getLabels({ ...(args ?? {}), ...(cursor ? { cursor } : {}) });
    items.push(...response.results);
    cursor = response.nextCursor;
  } while (cursor);
  return items;
}

export async function getAllTasksByFilter(
  api: Pick<PaginatedApi, "getTasksByFilter">,
  query: string
): Promise<Task[]> {
  const items: Task[] = [];
  let cursor: string | null = null;
  do {
    const response = await api.getTasksByFilter({ query, ...(cursor ? { cursor } : {}) });
    items.push(...response.results);
    cursor = response.nextCursor;
  } while (cursor);
  return items;
}
