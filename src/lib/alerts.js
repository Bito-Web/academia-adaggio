import Swal from 'sweetalert2'

const brand = {
  background: '#fff0cf',
  color: '#2b1b1b',
  confirmButtonColor: '#ad0d27',
  cancelButtonColor: '#bc7c74',
  confirmButtonText: 'Aceptar',
  cancelButtonText: 'Cancelar',
}

export function notifySuccess(title, text) {
  return Swal.fire({ ...brand, icon: 'success', title, text })
}

export function notifyError(title, text) {
  return Swal.fire({ ...brand, icon: 'error', title, text })
}

export function notifyInfo(title, html) {
  return Swal.fire({ ...brand, icon: 'info', title, html })
}

export function confirmAction({ title, text, confirmText = 'Confirmar' }) {
  return Swal.fire({
    ...brand,
    icon: 'warning',
    title,
    text,
    confirmButtonText: confirmText,
    showCancelButton: true,
  }).then((result) => result.isConfirmed)
}

export function toast(title, icon = 'success') {
  return Swal.fire({
    toast: true,
    position: 'bottom-end',
    icon,
    title,
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
    background: '#fff0cf',
    color: '#2b1b1b',
  })
}

export { Swal }
