import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const cardSchema = z.object({
  name: z.string().min(1, "Name is required"),
  number: z.string().min(16, "Card number must be 16 digits"),
  month: z.string().min(2, "MM"),
  year: z.string().min(2, "YY"),
  cvc: z.string().min(3, "CVC"),
});

function CardForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(cardSchema),
  });

  const onSubmit = (data) => {
    console.log(data);
    alert("Card Submitted!");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full max-w-md space-y-6 text-gray-700"
    >
      {/* Cardholder Name */}
      <div>
        <label className="block text-sm font-semibold mb-1 uppercase tracking-wider">
          Cardholder Name
        </label>
        <input
          type="text"
          {...register("name")}
          placeholder="e.g. Jane Appleseed"
          className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
        />
        {errors.name && (
          <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
        )}
      </div>

      {/* Card Number */}
      <div>
        <label className="block text-sm font-semibold mb-1 uppercase tracking-wider">
          Card Number
        </label>
        <input
          type="text"
          {...register("number")}
          placeholder="e.g. 1234 5678 9123 0000"
          className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
        />
        {errors.number && (
          <p className="text-red-500 text-sm mt-1">{errors.number.message}</p>
        )}
      </div>

      {/* Expiry + CVC */}
      <div className="flex space-x-4">
        <div className="flex flex-col">
          <label className="block text-sm font-semibold mb-1 uppercase tracking-wider">
            Exp. Date (MM/YY)
          </label>
          <div className="flex space-x-2">
            <input
              type="text"
              {...register("month")}
              placeholder="MM"
              className="w-16 rounded-md border border-gray-300 px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
            />
            <input
              type="text"
              {...register("year")}
              placeholder="YY"
              className="w-16 rounded-md border border-gray-300 px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
            />
          </div>
          {(errors.month || errors.year) && (
            <p className="text-red-500 text-sm mt-1">
              {errors.month?.message || errors.year?.message}
            </p>
          )}
        </div>

        <div className="flex-1">
          <label className="block text-sm font-semibold mb-1 uppercase tracking-wider">
            CVC
          </label>
          <input
            type="text"
            {...register("cvc")}
            placeholder="e.g. 123"
            className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
          />
          {errors.cvc && (
            <p className="text-red-500 text-sm mt-1">{errors.cvc.message}</p>
          )}
        </div>
      </div>

      {/* Submit Button */}
      <button
  type="submit"
  className="w-full bg-purple-950 hover:bg-purple-950 text-white text-sm font-semibold py-3 rounded-md transition-all duration-200"
>
  Confirm
</button>
</form>
  );
}

export default CardForm;
