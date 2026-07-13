"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";


const schema = yup.object({
  name: yup
    .string()
    .required("Le nom est obligatoire")
    .min(4, "Le nom doit contenir au moins 4 caractères"),

  email: yup
    .string()
    .required("L'email est obligatoire")
    .email("Email invalide"),

  telephone: yup
    .string()
    .required("Le téléphone est obligatoire")
    .matches(
      /^[0-9]{8}$/,
      "Le téléphone doit contenir exactement 8 chiffres"
    ),

  message: yup
    .string()
    .required("Le message est obligatoire")
    .max(30, "Le message ne doit pas dépasser 30 caractères"),
});


export default function ContactForm() {

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });


  const onSubmit = (data) => {
    console.log(data);
    alert("Message envoyé avec succès !");
  };


  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-lg mx-auto bg-white shadow-md rounded-xl p-6"
    >

      <h1 className="text-3xl text-primaire font-[var(--font-titre)] text-center mb-6">
        Contactez-nous
      </h1>


      {/* Nom */}
      <input
        type="text"
        placeholder="Nom"
        {...register("name")}
        className="w-full border p-3 rounded mb-2"
      />

      <p className="text-red-500 text-sm">
        {errors.name?.message}
      </p>


      {/* Email */}
      <input
        type="email"
        placeholder="Email"
        {...register("email")}
        className="w-full border p-3 rounded mb-2"
      />

      <p className="text-red-500 text-sm">
        {errors.email?.message}
      </p>


      {/* Téléphone */}
      <input
        type="text"
        placeholder="Téléphone"
        {...register("telephone")}
        className="w-full border p-3 rounded mb-2"
      />

      <p className="text-red-500 text-sm">
        {errors.telephone?.message}
      </p>


      {/* Message */}
      <textarea
        placeholder="Votre message"
        {...register("message")}
        className="w-full border p-3 rounded mb-2"
        rows="4"
      />

      <p className="text-red-500 text-sm">
        {errors.message?.message}
      </p>


      {/* Bouton */}
      <button
        type="submit"
        className="w-full bg-secondaire text-white py-3 rounded-lg mt-4 hover:opacity-90"
      >
        Envoyer
      </button>

    </form>
  );
}