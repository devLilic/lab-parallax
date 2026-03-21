import type { EditableProject, SerializedEditableProject } from './model';
export declare function serializeEditableProject(project: EditableProject): SerializedEditableProject;
export declare function deserializeEditableProject(payload: unknown): EditableProject;
