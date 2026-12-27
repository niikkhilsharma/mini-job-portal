import axios from "axios";

export async function getJobs(page = 1, limit = 10, jobTypes: string[] = []) {
  try {
    const params = new URLSearchParams({
      page: String(page),
      limit: String(limit),
    });

    for (const jobType of jobTypes) {
      params.append("jobType", jobType);
    }

    const request = await axios.get(`/api/jobs?${params.toString()}`);
    return request.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const data = error.response?.data;
      const message =
        typeof data === "string"
          ? data
          : data != null
            ? JSON.stringify(data)
            : error.message;
      throw new Error(message);
    }

    throw new Error(
      error instanceof Error ? error.message : "Failed to load jobs",
    );
  }
}
