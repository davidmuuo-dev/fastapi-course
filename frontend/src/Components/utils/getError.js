export function getError(error) {
  if (error.response) {
    const detail = error.response.data?.detail;

    if (typeof detail === "string") {
      return detail;
    }

    if (Array.isArray(detail)) {
      return detail
        .map((err) => {
          const field = err.loc?.[err.loc.length - 1];
          return field && field !== "body" ? `${field}: ${err.msg}` : err.msg;
        })
        .join(", ");
    }

    return error.response.statusText || "Something went wrong";
  }

  if (error.request) {
    return "Server is not responding. Please check your connection.";
  }

  return error.message || "Something went wrong";
}
