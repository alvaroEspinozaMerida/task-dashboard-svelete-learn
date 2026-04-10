export type Priority = 'low' | 'medium' | 'high';

// Reorganized the task type so it is no longer owned by page
// this allows other compoenttts to reuse this same type
// real world data organization
export type Task = {
	id: number;
	title: string;
	description: string;
	completed: boolean;
	priority: Priority;
};
