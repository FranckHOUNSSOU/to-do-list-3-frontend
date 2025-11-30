import * as yup from 'yup';

export const emailValidator = yup
  .string()
  .required('L\'email est requis')
  .email('Veuillez entrer un email valide');

export const passwordValidator = yup
  .string()
  .required('Le mot de passe est requis')
  .min(6, 'Le mot de passe doit contenir au moins 6 caractères')
  .max(100, 'Le mot de passe ne doit pas dépasser 100 caractères');

export const confirmPasswordValidator = yup
  .string()
  .oneOf([yup.ref('mot_de_passe'), null], 'Les mots de passe doivent correspondre')
  .required('La confirmation du mot de passe est requise');

export const firstNameValidator = yup
  .string()
  .required('Le prénom est requis')
  .min(2, 'Le prénom doit contenir au moins 2 caractères')
  .max(50, 'Le prénom ne doit pas dépasser 50 caractères');

export const lastNameValidator = yup
  .string()
  .required('Le nom est requis')
  .min(2, 'Le nom doit contenir au moins 2 caractères')
  .max(50, 'Le nom ne doit pas dépasser 50 caractères');

export const registrationSchema = yup.object().shape({
  email: emailValidator,
  mot_de_passe: passwordValidator,
  confirmPassword: confirmPasswordValidator,
  prenom: firstNameValidator,
  nom: lastNameValidator,
  photo: yup.mixed()
    .test('fileSize', 'La taille de l\'image est trop grande', (value) => {
      if (!value || (Array.isArray(value) && value.length === 0)) return true; // optional
      const file = Array.isArray(value) ? value[0] : value;
      return file.size <= 2000000; // 2MB max
    })
    .test('fileType', 'Format d\'image non supporté', (value) => {
      if (!value || (Array.isArray(value) && value.length === 0)) return true; // optional
      const file = Array.isArray(value) ? value[0] : value;
      return ['image/jpeg', 'image/png', 'image/jpg'].includes(file.type);
    })
});
