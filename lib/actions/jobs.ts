import type { JobForm } from "@/lib/jobs"

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000 "
export const createjob = async (data: JobForm) => {
  const res = await fetch(`${BASE_URL}/jobs`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(data),
  })
  return res.json()
}

export const deletejob = async (jobid: string) => {
  const res = await fetch(`${BASE_URL}/jobs/${jobid}`, {
    method: "DELETE",
  })
  return res.json()
}
