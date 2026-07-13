"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";


const schema = yup.object({
  nom: yup
    .string()
    .required("Le nom est obligatoire"),

  email: yup
    .string()
    .email("Email invalide")
    .required("L'email est obligatoire"),

  password: yup
    .string()
    .min(4, "Minimum 4 caractères")
    .required("Le mot de passe est obligatoire"),

  confirmPassword: yup
    .string()
    .oneOf(
      [yup.ref("password")],
      "Les mots de passe ne correspondent pas"
    )
    .required("La confirmation est obligatoire"),

  conditions: yup
    .boolean()
    .oneOf(
      [true],
      "Vous devez accepter les conditions"
    ),
});


export default function AbonnementForm() {

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });


  const onSubmit = (data) => {
    console.log(data);
    alert("Abonnement confirmé !");
  };


  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-md mx-auto bg-white shadow-lg rounded-xl p-6"
    >

      <h1 className="font-[var(--font-titre)] text-3xl text-primaire text-center mb-6">
        Abonnement TechNews
      </h1>


      {/* Nom */}
      <input
        type="text"
        placeholder="Nom"
        {...register("nom")}
        className="w-full border rounded p-3 mb-2"
      />

      <p className="text-red-500 text-sm">
        {errors.nom?.message}
      </p>


      {/* Email */}
      <input
        type="email"
        placeholder="Email"
        {...register("email")}
        className="w-full border rounded p-3 mb-2"
      />

      <p className="text-red-500 text-sm">
        {errors.email?.message}
      </p>


      {/* Mot de passe */}
      <input
        type="password"
        placeholder="Mot de passe"
        {...register("password")}
        className="w-full border rounded p-3 mb-2"
      />

      <p className="text-red-500 text-sm">
        {errors.password?.message}
      </p>


      {/* Confirmation */}
      <input
        type="password"
        placeholder="Confirmation du mot de passe"
        {...register("confirmPassword")}
        className="w-full border rounded p-3 mb-2"
      />

      <p className="text-red-500 text-sm">
        {errors.confirmPassword?.message}
      </p>


      {/* Conditions */}
      <div className="flex items-center gap-2 my-4">
        <input
          type="checkbox"
          {...register("conditions")}
        />

        <label>
          J'accepte les conditions
        </label>
      </div>

      <p className="text-red-500 text-sm">
        {errors.conditions?.message}
      </p>


      {/* Bouton */}
      <button
        type="submit"
        className="w-full bg-secondaire text-white py-3 rounded-lg hover:opacity-90"
      >
        S'abonner
      </button>

    </form>
  );
}