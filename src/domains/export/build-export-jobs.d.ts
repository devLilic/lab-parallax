import type { EditableProject } from '@domains/scene';
import type { BuildExportJobsOptions, ExportJob } from './model';
export declare function buildExportJobs(project: EditableProject, options: BuildExportJobsOptions): ExportJob[];
