import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { motion } from "motion/react";
import { ConfettiBurst } from "./confetti-burst";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

type FormValues = {
  fullName: string;
  email: string;
  memberType: string;
  clubName: string;
  reason: string;
};

const inputClass =
  "w-full rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-stone-900 shadow-sm outline-none transition focus:border-[#772432] focus:ring-2 focus:ring-[#772432]/30 aria-invalid:border-[#A8813A] aria-invalid:ring-[#A8813A]/30";

const labelClass = "mb-1.5 block text-sm font-medium text-stone-700";

export function RegistrationForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      fullName: "",
      email: "",
      memberType: "",
      clubName: "",
      reason: "",
    },
  });

  const onSubmit = async (data: FormValues) => {
    console.log("Registration submit:", data);
    
    if (isSupabaseConfigured() && supabase) {
      try {
        const { error } = await supabase.from("registrations").insert([
          {
            full_name: data.fullName,
            email: data.email,
            member_type: data.memberType,
            club_name: data.clubName,
            reason: data.reason,
          },
        ]);

        if (error) {
          console.error("Supabase insert error:", error);
          toast.error("Failed to save to database: " + error.message);
          return;
        }
        
        toast.success("Welcome to the 325th Milestone Meeting family!");
      } catch (err: any) {
        console.error("Network or execution error:", err);
        toast.error("An unexpected error occurred. Please try again.");
        return;
      }
    } else {
      // Fallback: Save to localStorage for demo/development purposes
      try {
        const localData = localStorage.getItem("registrations");
        const registrations = localData ? JSON.parse(localData) : [];
        registrations.push({
          id: Math.random().toString(36).substring(2, 11),
          full_name: data.fullName,
          email: data.email,
          member_type: data.memberType,
          club_name: data.clubName,
          reason: data.reason,
          created_at: new Date().toISOString(),
        });
        localStorage.setItem("registrations", JSON.stringify(registrations));
        toast.info("Demo Mode: Saved locally. Configure Supabase variables in .env to connect to the database.");
        toast.success("Welcome to the 325th Milestone Meeting family!");
      } catch (err) {
        console.error("Local storage error:", err);
        toast.success("Welcome to the 325th Milestone Meeting family!");
      }
    }

    reset();
    setSubmitted(true);
  };

  return (
    <div className="mx-auto w-full max-w-xl px-4 py-12 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative overflow-hidden rounded-2xl bg-white shadow-[0_20px_60px_-20px_rgba(119,36,50,0.25)]"
      >
        <div className="bg-[#772432] px-6 py-6 sm:px-10">
          <p className="text-xs uppercase tracking-[0.3em] text-[#E8C98A]">
            KIT Toastmasters Club
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
            325th Milestone Meeting — You're Invited
          </h2>
        </div>
        <div className="h-0.5 w-full bg-[#A8813A]" />

        {submitted ? (
          <div className="relative px-6 py-12 text-center sm:px-10 flex flex-col items-center">
            <ConfettiBurst count={36} durationMs={1400} />
            <h3 className="font-display text-2xl text-[#772432] sm:text-3xl">
              Welcome to the 325th Milestone Meeting family!
            </h3>
            <p className="mt-3 text-stone-600 max-w-md">
              We'll be in touch soon with details for your seat at this milestone evening.
            </p>

            <div className="mt-8 w-full max-w-sm rounded-xl border border-stone-200 bg-[#FAF9F7] p-5 shadow-sm">
              <h4 className="font-medium text-[#772432] text-sm uppercase tracking-wider">
                Discover KIT Toastmasters
              </h4>
              <p className="mt-1.5 text-xs text-stone-500">
                Want to know more about our club activities, past meetings, and how we help members grow?
              </p>
              <a
                href="https://www.kittoastmasters.live/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-[#772432] px-5 py-2.5 text-sm font-medium text-[#E8C98A] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#5C1A26] hover:shadow-md"
              >
                Visit KIT Toastmasters Website
                <svg
                  className="ml-1.5 h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </a>
            </div>

            <button
              onClick={() => setSubmitted(false)}
              className="mt-8 inline-flex items-center justify-center text-xs font-medium text-stone-500 underline underline-offset-4 transition hover:text-[#772432]"
            >
              Register another guest
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5 px-6 py-8 sm:px-10 sm:py-10"
            noValidate
          >
            <p className="text-sm text-stone-600">
              Reserve your place at our 325th Milestone Meeting. Whether you're visiting for
              the first time or returning home — we'd be honoured to have you.
            </p>

            <div>
              <label htmlFor="fullName" className={labelClass}>Full Name</label>
              <input
                id="fullName"
                type="text"
                autoComplete="name"
                aria-invalid={!!errors.fullName}
                className={inputClass}
                {...register("fullName", { required: "Please share your name" })}
              />
              {errors.fullName && (
                <p className="mt-1 text-xs text-[#772432]">{errors.fullName.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className={labelClass}>Email Address</label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                aria-invalid={!!errors.email}
                className={inputClass}
                {...register("email", {
                  required: "Email is required",
                  pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" },
                })}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-[#772432]">{errors.email.message}</p>
              )}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="memberType" className={labelClass}>Member Type</label>
                <select
                  id="memberType"
                  aria-invalid={!!errors.memberType}
                  className={inputClass}
                  {...register("memberType", { required: "Select one" })}
                >
                  <option value="">Select…</option>
                  <option value="guest">Guest</option>
                  <option value="toastmaster">Toastmaster</option>
                </select>
                {errors.memberType && (
                  <p className="mt-1 text-xs text-[#772432]">{errors.memberType.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="clubName" className={labelClass}>Club Name</label>
                <input
                  id="clubName"
                  type="text"
                  aria-invalid={!!errors.clubName}
                  className={inputClass}
                  {...register("clubName", { required: "Club name is required" })}
                />
                {errors.clubName && (
                  <p className="mt-1 text-xs text-[#772432]">{errors.clubName.message}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="reason" className={labelClass}>
                Why do you want to join?
              </label>
              <textarea
                id="reason"
                rows={4}
                className={inputClass}
                {...register("reason", { required: "Please share a short reason" })}
              />
              {errors.reason && (
                <p className="mt-1 text-xs text-[#772432]">{errors.reason.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="group inline-flex w-full items-center justify-center rounded-full bg-[#772432] px-6 py-3 font-medium text-[#E8C98A] shadow-md transition hover:-translate-y-0.5 hover:bg-[#5C1A26] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Registering…" : "Register Now"}
            </button>
          </form>
        )}
      </motion.div>

      <p className="mt-6 text-center text-xs uppercase tracking-[0.3em] text-stone-500">
        Where Leaders Are Made
      </p>
    </div>
  );
}