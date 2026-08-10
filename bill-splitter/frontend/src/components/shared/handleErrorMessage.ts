import { AxiosError } from "axios";

export function getErrorMessage(error: unknown, message: string): string {
  if (error instanceof AxiosError) {
    const data = error.response?.data;

    if (data.message) return data.message;

    if (typeof data === "string") return data;

    if (data && typeof data === "object") {
      // yo chahi DRF ko validation ko lagi sometimes drf ko error response is wierd like {"email": ["This field is required.]
      const firstKey = Object.keys(data)[0];
      const firstValue = data[firstKey];
      if (Array.isArray(firstValue)) return firstValue[0];
    }
  }

  return message;
}
