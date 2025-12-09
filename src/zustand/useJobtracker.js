import { create } from "zustand";
import { persist } from "zustand/middleware";

const useJobtracker = create(
  persist(
    (set) => ({
      jobList: [],

      addJobList: (payload) =>
        set((state) => ({
          jobList: [...state.jobList, payload],
        })),

      updateStatus: (id, value) =>
        set((state) => ({
          jobList: state.jobList.map((job) =>
            job.id === id ? { ...job, status: value } : job
          ),
        })),

      deleteStatus: (id) =>
        set((state) => ({
          jobList: state.jobList.filter((job) => job.id !== id),
        })),
    }),
    { name: "jobdetails" }
  )
);

export default useJobtracker;
