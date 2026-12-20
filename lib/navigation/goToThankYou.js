const SUCCESS_DELAY_MS = 1600;

/**
 * Confirms the submission, then does a full-page navigation to the thank-you URL
 * so Google Tag / GTM page-view conversion triggers fire reliably
 * (client-side router.push does not).
 *
 * If the form already shows its own success popup, that one is kept.
 */
export function goToThankYou(path = '/thankyou', { alert = true } = {}) {
  if (typeof window === 'undefined') return;
  const go = () => window.location.assign(path);
  if (!alert) {
    go();
    return;
  }
  import('sweetalert2')
    .then(({ default: Swal }) => {
      if (!Swal.isVisible()) {
        Swal.fire({
          icon: 'success',
          title: 'Thank you!',
          text: 'We have received your details. Our team will contact you shortly.',
          confirmButtonColor: '#036c2d',
          showConfirmButton: false,
          timer: SUCCESS_DELAY_MS,
          timerProgressBar: true,
        });
      }
      setTimeout(go, SUCCESS_DELAY_MS);
    })
    .catch(go);
}
