import toast from "react-hot-toast";
import Swal from "sweetalert2";

export function notifySuccess(message) {
  toast.success(message);
}

export function notifyError(message) {
  toast.error(message);
}

export function showSuccessAlert(title, text) {
  return Swal.fire({
    icon: "success",
    title,
    text,
    confirmButtonColor: "#059669",
  });
}

export function showErrorAlert(title, text) {
  return Swal.fire({
    icon: "error",
    title,
    text,
    confirmButtonColor: "#dc2626",
  });
}

export async function confirmDeleteDialog(
  title = "Delete this task?",
  text = "This action cannot be undone and will remove the task from the database."
) {
  const result = await Swal.fire({
    title,
    text,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#dc2626",
    cancelButtonColor: "#64748b",
    confirmButtonText: "Yes, delete it",
    cancelButtonText: "Cancel",
  });
  return result.isConfirmed;
}
