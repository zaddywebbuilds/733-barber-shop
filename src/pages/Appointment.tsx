import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ChevronRight, ChevronLeft, CheckCircle, Upload, X } from "lucide-react";
import { Link } from "react-router-dom";
import { verifiedServices } from "../data/servicesData";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

const schema = z.object({
  service: z.string().min(1, "Choisissez une prestation"),
  fadeHeight: z.string().optional(),
  topLength: z.string().optional(),
  beardOption: z.string().optional(),
  notes: z.string().max(500).optional(),
  dateFirst: z.string().min(1, "Choisissez une date"),
  dateSecond: z.string().optional(),
  timePref: z.string().min(1, "Choisissez un créneau"),
  fullName: z.string().min(2, "Votre nom complet"),
  phone: z.string().min(8, "Numéro de téléphone requis"),
  email: z.string().email("Email invalide").optional().or(z.literal("")),
  contactMethod: z.enum(["phone", "email", "sms"]),
  consent: z.boolean().refine((v) => v, "Vous devez accepter"),
});

type FormData = z.infer<typeof schema>;

const STEPS = [
  { id: 1, label: "Prestation" },
  { id: 2, label: "Style" },
  { id: 3, label: "Inspiration" },
  { id: 4, label: "Date" },
  { id: 5, label: "Contact" },
  { id: 6, label: "Récap" },
];

const inputClass = "w-full px-4 py-3 text-sm font-body focus:outline-none transition-colors rounded-lg";
const inputStyle = { background: "var(--card-bg)", border: "1px solid var(--border)", color: "var(--sand)" };
const inputFocusStyle = { borderColor: "var(--gold)" };

export default function Appointment() {
  const [step, setStep] = useState(1);
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const { register, handleSubmit, trigger, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: { contactMethod: "phone", consent: false },
  });

  const values = watch();

  const validateStep = async () => {
    const fieldMap: Record<number, (keyof FormData)[]> = {
      1: ["service"],
      2: [],
      3: [],
      4: ["dateFirst", "timePref"],
      5: ["fullName", "phone", "consent"],
    };
    return trigger(fieldMap[step] ?? []);
  };

  const nextStep = async () => { if (await validateStep()) setStep((s) => s + 1); };
  const prevStep = () => setStep((s) => s - 1);

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError("");
    const selected = Array.from(e.target.files ?? []);
    const valid = selected.filter((f) => {
      if (!ALLOWED_TYPES.includes(f.type)) { setFileError("Types acceptés : JPG, PNG, WebP"); return false; }
      if (f.size > MAX_FILE_SIZE) { setFileError("Taille max : 5 Mo par image"); return false; }
      return true;
    });
    setFiles((prev) => [...prev, ...valid].slice(0, 3));
  };

  const onSubmit = async (_data: FormData) => { setSubmitted(true); };

  if (submitted) {
    return (
      <main id="main-content" className="pt-28 md:pt-36 pb-20 min-h-svh">
        <motion.div
          className="text-center py-20 px-6 max-w-lg mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <CheckCircle size={48} className="mx-auto mb-6" style={{ color: "var(--gold)" }} />
          <h2 className="font-editorial text-[var(--sand)] text-4xl font-bold mb-4">Demande envoyée.</h2>
          <p className="text-sm leading-relaxed mb-8" style={{ color: "var(--sand-soft)" }}>
            Le salon vous recontactera pour confirmer votre rendez-vous.
          </p>
          <div className="p-5 rounded-2xl mb-8" style={{ background: "var(--card-bg)", border: "1px solid var(--border-gold)" }}>
            <p className="font-label text-[10px] tracking-widest uppercase mb-2" style={{ color: "var(--gold)" }}>
              Rappel important
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "var(--sand-soft)" }}>
              Cette demande n'est pas encore confirmée. 733 Barber Shop vous contactera pour valider la date et l'heure.
            </p>
          </div>
          <Link to="/" className="btn btn-gold">Retour à l'accueil</Link>
        </motion.div>
      </main>
    );
  }

  return (
    <>
      <Helmet>
        <title>Rendez-vous — 733 Barber Shop Six-Fours-les-Plages</title>
        <meta name="description" content="Demandez votre rendez-vous au 733 Barber Shop à Six-Fours-les-Plages." />
      </Helmet>

      <main id="main-content" className="pt-28 md:pt-36 pb-20">
        <div className="max-w-2xl mx-auto px-6 md:px-0">
          <motion.div
            className="mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="eyebrow mb-3">Rendez-vous</p>
            <h1 className="font-editorial text-[var(--sand)]" style={{ fontSize: "clamp(2rem,4vw,3rem)" }}>
              Votre demande
            </h1>
          </motion.div>

          {/* Step indicators */}
          <div className="flex items-center justify-between mb-10">
            {STEPS.map((s, i) => (
              <div key={s.id} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className="w-7 h-7 flex items-center justify-center text-xs font-label font-bold transition-colors duration-300 rounded-full"
                    style={{
                      background: s.id < step ? "var(--gold)" : s.id === step ? "transparent" : "transparent",
                      border: `1px solid ${s.id <= step ? "var(--gold)" : "var(--border)"}`,
                      color: s.id < step ? "var(--void)" : s.id === step ? "var(--gold)" : "var(--sand-faint)",
                    }}
                  >
                    {s.id < step ? "✓" : s.id}
                  </div>
                  <span className="hidden md:block font-label text-[8px] tracking-widest uppercase mt-1" style={{ color: "var(--sand-faint)" }}>
                    {s.label}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div
                    className="h-px w-5 md:w-8 lg:w-12 mx-1 transition-colors duration-300"
                    style={{ background: s.id < step ? "var(--gold)" : "var(--border)" }}
                  />
                )}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit(onSubmit)}>
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h3 className="font-body font-semibold text-lg mb-6" style={{ color: "var(--sand)" }}>Quelle prestation souhaitez-vous ?</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {verifiedServices.map((s) => (
                      <label key={s.id} className="cursor-pointer">
                        <input type="radio" {...register("service")} value={s.id} className="sr-only peer" />
                        <div
                          className="p-4 rounded-xl transition-all peer-checked:border-[var(--gold)]"
                          style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
                        >
                          <p className="text-xl mb-1">{s.emoji}</p>
                          <p className="font-label font-bold tracking-wider uppercase text-sm mb-1" style={{ color: "var(--sand)" }}>{s.name}</p>
                          <p className="font-body text-xs" style={{ color: "var(--sand-soft)" }}>{s.shortDescription}</p>
                          {s.price && <p className="font-editorial grad-gold text-lg mt-1">{s.price}€</p>}
                        </div>
                      </label>
                    ))}
                  </div>
                  {errors.service && <p className="text-red-400 text-sm mt-2">{errors.service.message}</p>}
                </motion.div>
              )}

              {step === 2 && (
                <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h3 className="font-body font-semibold text-lg mb-6" style={{ color: "var(--sand)" }}>Précisez votre style</h3>
                  <div className="space-y-5">
                    {[
                      { label: "Hauteur du dégradé", field: "fadeHeight" as const, opts: ["Bas", "Moyen", "Haut", "Taper", "À conseiller"] },
                      { label: "Longueur du dessus", field: "topLength" as const, opts: ["Très court", "Court", "Moyen", "Long", "À conserver"] },
                      { label: "Barbe", field: "beardOption" as const, opts: ["Sans barbe", "Barbe courte", "Barbe structurée", "Barbe longue", "À conseiller"] },
                    ].map(({ label, field, opts }) => (
                      <div key={field}>
                        <label className="block font-label tracking-widest text-[10px] uppercase mb-2" style={{ color: "var(--gold)" }}>{label}</label>
                        <select {...register(field)} className={inputClass} style={inputStyle}>
                          <option value="">Non concerné / À conseiller</option>
                          {opts.map((o) => <option key={o} value={o.toLowerCase().replace(/ /g, "-")}>{o}</option>)}
                        </select>
                      </div>
                    ))}
                    <div>
                      <label className="block font-label tracking-widest text-[10px] uppercase mb-2" style={{ color: "var(--gold)" }}>Notes (optionnel)</label>
                      <textarea
                        {...register("notes")}
                        className={inputClass}
                        style={{ ...inputStyle, resize: "none" }}
                        rows={3}
                        placeholder="Précisez votre demande..."
                        maxLength={500}
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h3 className="font-body font-semibold text-lg mb-2" style={{ color: "var(--sand)" }}>Photos d'inspiration (optionnel)</h3>
                  <p className="text-sm mb-6" style={{ color: "var(--sand-soft)" }}>Jusqu'à 3 images. JPG, PNG, WebP. 5 Mo max.</p>
                  <div
                    className="border-2 border-dashed p-8 text-center rounded-xl transition-colors"
                    style={{ borderColor: "var(--border-gold)" }}
                  >
                    <Upload size={28} className="mx-auto mb-3" style={{ color: "var(--sand-faint)" }} />
                    <p className="text-sm mb-3" style={{ color: "var(--sand-soft)" }}>Glissez vos images ou cliquez pour sélectionner</p>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      onChange={handleFiles}
                      className="hidden"
                      id="inspiration-files"
                      disabled={files.length >= 3}
                    />
                    <label
                      htmlFor="inspiration-files"
                      className={`inline-block font-label tracking-widest text-xs uppercase px-6 py-2 rounded-full cursor-pointer transition-all ${files.length >= 3 ? "opacity-40 cursor-not-allowed" : ""}`}
                      style={{ border: "1px solid var(--gold)", color: "var(--gold)" }}
                    >
                      Choisir des images
                    </label>
                  </div>
                  {fileError && <p className="text-red-400 text-sm mt-2">{fileError}</p>}
                  {files.length > 0 && (
                    <div className="mt-4 grid grid-cols-3 gap-3">
                      {files.map((file, i) => (
                        <div key={i} className="relative aspect-square rounded-xl overflow-hidden" style={{ background: "var(--card-bg)" }}>
                          <img src={URL.createObjectURL(file)} alt="" className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => setFiles((p) => p.filter((_, idx) => idx !== i))}
                            className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full flex items-center justify-center"
                            style={{ background: "rgba(10,10,14,0.8)", color: "var(--sand)" }}
                          >
                            <X size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {step === 4 && (
                <motion.div key="s4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h3 className="font-body font-semibold text-lg mb-6" style={{ color: "var(--sand)" }}>Quand souhaitez-vous venir ?</h3>
                  <div className="space-y-5">
                    <div>
                      <label className="block font-label tracking-widest text-[10px] uppercase mb-2" style={{ color: "var(--gold)" }}>Date souhaitée *</label>
                      <input type="date" {...register("dateFirst")} min={new Date().toISOString().split("T")[0]} className={inputClass} style={inputStyle} />
                      {errors.dateFirst && <p className="text-red-400 text-sm mt-1">{errors.dateFirst.message}</p>}
                    </div>
                    <div>
                      <label className="block font-label tracking-widest text-[10px] uppercase mb-2" style={{ color: "var(--gold)" }}>Date alternative (optionnel)</label>
                      <input type="date" {...register("dateSecond")} min={new Date().toISOString().split("T")[0]} className={inputClass} style={inputStyle} />
                    </div>
                    <div>
                      <label className="block font-label tracking-widest text-[10px] uppercase mb-2" style={{ color: "var(--gold)" }}>Créneau préféré *</label>
                      <div className="grid grid-cols-3 gap-2">
                        {["Matin", "Après-midi", "Fin de journée"].map((t) => (
                          <label key={t} className="cursor-pointer">
                            <input type="radio" {...register("timePref")} value={t} className="sr-only peer" />
                            <div
                              className="p-3 text-center rounded-xl transition-all font-label text-xs tracking-wider uppercase peer-checked:border-[var(--gold)]"
                              style={{ background: "var(--card-bg)", border: "1px solid var(--border)", color: "var(--sand-soft)" }}
                            >
                              {t}
                            </div>
                          </label>
                        ))}
                      </div>
                      {errors.timePref && <p className="text-red-400 text-sm mt-1">{errors.timePref.message}</p>}
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 5 && (
                <motion.div key="s5" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h3 className="font-body font-semibold text-lg mb-6" style={{ color: "var(--sand)" }}>Vos coordonnées</h3>
                  <div className="space-y-5">
                    <div>
                      <label className="block font-label tracking-widest text-[10px] uppercase mb-2" style={{ color: "var(--gold)" }}>Nom complet *</label>
                      <input {...register("fullName")} className={inputClass} style={inputStyle} onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)} onBlur={(e) => Object.assign(e.target.style, inputStyle)} placeholder="Votre nom" autoComplete="name" />
                      {errors.fullName && <p className="text-red-400 text-sm mt-1">{errors.fullName.message}</p>}
                    </div>
                    <div>
                      <label className="block font-label tracking-widest text-[10px] uppercase mb-2" style={{ color: "var(--gold)" }}>Téléphone *</label>
                      <input {...register("phone")} type="tel" className={inputClass} style={inputStyle} placeholder="06 XX XX XX XX" autoComplete="tel" />
                      {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone.message}</p>}
                    </div>
                    <div>
                      <label className="block font-label tracking-widest text-[10px] uppercase mb-2" style={{ color: "var(--gold)" }}>Email (optionnel)</label>
                      <input {...register("email")} type="email" className={inputClass} style={inputStyle} placeholder="votre@email.com" autoComplete="email" />
                    </div>
                    <div>
                      <label className="block font-label tracking-widest text-[10px] uppercase mb-2" style={{ color: "var(--gold)" }}>Contact préféré</label>
                      <div className="grid grid-cols-3 gap-2">
                        {[{ val: "phone", label: "Appel" }, { val: "sms", label: "SMS" }, { val: "email", label: "Email" }].map((m) => (
                          <label key={m.val} className="cursor-pointer">
                            <input type="radio" {...register("contactMethod")} value={m.val} className="sr-only peer" />
                            <div className="p-3 text-center rounded-xl transition-all font-label text-xs tracking-wider uppercase peer-checked:border-[var(--gold)]" style={{ background: "var(--card-bg)", border: "1px solid var(--border)", color: "var(--sand-soft)" }}>{m.label}</div>
                          </label>
                        ))}
                      </div>
                    </div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input type="checkbox" {...register("consent")} className="mt-1 w-4 h-4" style={{ accentColor: "var(--gold)" }} />
                      <span className="text-sm" style={{ color: "var(--sand-soft)" }}>
                        J'accepte que mes données soient utilisées uniquement pour traiter ma demande de rendez-vous. *
                      </span>
                    </label>
                    {errors.consent && <p className="text-red-400 text-sm">{errors.consent.message}</p>}
                  </div>
                </motion.div>
              )}

              {step === 6 && (
                <motion.div key="s6" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h3 className="font-body font-semibold text-lg mb-6" style={{ color: "var(--sand)" }}>Récapitulatif</h3>
                  <div className="space-y-3 mb-8">
                    {([
                      ["Prestation", verifiedServices.find((s) => s.id === values.service)?.name ?? values.service],
                      ["Date souhaitée", values.dateFirst],
                      ["Date alternative", values.dateSecond ?? "—"],
                      ["Créneau", values.timePref],
                      ["Nom", values.fullName],
                      ["Téléphone", values.phone],
                      ["Contact préféré", values.contactMethod],
                      ["Photos d'inspiration", files.length > 0 ? `${files.length} image(s)` : "Aucune"],
                    ] as [string, string][]).map(([k, v]) => (
                      <div key={k} className="flex gap-4 pb-2" style={{ borderBottom: "1px solid var(--border)" }}>
                        <span className="font-label tracking-widest text-[10px] uppercase w-32 shrink-0" style={{ color: "var(--gold)" }}>{k}</span>
                        <span className="font-body text-sm" style={{ color: "var(--sand)" }}>{v}</span>
                      </div>
                    ))}
                  </div>
                  <div className="p-5 rounded-2xl mb-6" style={{ background: "var(--card-bg)", border: "1px solid var(--border-gold)" }}>
                    <p className="text-sm" style={{ color: "var(--sand-soft)" }}>
                      <strong style={{ color: "var(--sand)" }}>Cette demande n'est pas encore confirmée.</strong>{" "}
                      733 Barber Shop vous contactera pour valider la date et l'heure.
                    </p>
                  </div>
                  <button type="submit" className="w-full btn btn-gold text-base font-bold">
                    Envoyer ma demande
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {step < 6 && (
              <div className="flex items-center justify-between mt-8">
                <button
                  type="button"
                  onClick={prevStep}
                  className={`flex items-center gap-2 font-label tracking-widest text-xs uppercase transition-colors ${step === 1 ? "invisible" : ""}`}
                  style={{ color: "var(--sand-faint)" }}
                >
                  <ChevronLeft size={14} /> Retour
                </button>
                <button type="button" onClick={nextStep} className="btn btn-gold">
                  {step === 5 ? "Vérifier" : "Suivant"}
                  <ChevronRight size={14} />
                </button>
              </div>
            )}
          </form>
        </div>
      </main>
    </>
  );
}
