export type Task = {
  id: number;
  title: string;
  notes?: string;
  done: boolean;
};

export const initialTasks: Task[] = [
  { id: 1, title: "Finish IWaMAD SIS3", notes: "Push to GitHub and check Pages", done: false },
  { id: 2, title: "Prepare for business statistics quiz", done: false },
  { id: 3, title: "Crochet a scarf", notes: "Buy more yarn", done: true },
];