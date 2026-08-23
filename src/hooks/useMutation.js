import { useState } from "react"

function useMutation(intialState, mutationFn) {
  const [data, setData] = useState(intialState)
  const [status, setStatus] = useState("not-mutated")

  const mutate = async () => {
    try {
      setStatus("loading")
      const res = await mutationFn()
      const json = await res.json()
      setData(json)
      setStatus("success")
    } catch {
      setStatus("failed")
    }
  }

  return { data, setData, status, setStatus, mutate }
}

export default useMutation