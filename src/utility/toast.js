import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.min.css';

export const showAlert = (type, title, text = '') => {
  Swal.fire({
    icon: type,       
    title: title,
    text: text,
    timer: 2000,   
    timerProgressBar: true,
    showConfirmButton: false,
    toast: true, 
    position: 'top-end',
  });
};
