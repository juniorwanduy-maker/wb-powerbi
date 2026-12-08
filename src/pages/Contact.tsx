import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Mail, MessageCircle, MapPin, CheckCircle2 } from "lucide-react";
import { contact } from "@/data/site";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome completo.").max(80, "Nome muito longo."),
  email: z.string().trim().email("Informe um e-mail válido."),
  company: z.string().trim().max(80, "Nome muito longo.").optional(),
  subject: z.string().trim().min(3, "Informe o assunto.").max(120, "Assunto muito longo."),
  message: z
    .string()
    .trim()
    .min(20, "Conte um pouco mais sobre o que você precisa (mínimo de 20 caracteres).")
    .max(2000, "Mensagem muito longa (máximo de 2000 caracteres)."),
});

type ContactForm = z.infer<typeof contactSchema>;

/**
 * Simula o envio do formulário.
 * Para plugar uma API real, substitua o corpo desta função por algo como:
 *
 *   const res = await fetch("/api/contato", {
 *     method: "POST",
 *     headers: { "Content-Type": "application/json" },
 *     body: JSON.stringify(data),
 *   });
 *   if (!res.ok) throw new Error("Falha no envio");
 *
 * (ex: Formspree, Resend, EmailJS ou um endpoint próprio)
 */
async function sendContact(data: ContactForm) {
  await new Promise((r) => setTimeout(r, 1200));
  console.log("[WB] Mensagem de contato:", data);
}

const fields = [
  { name: "name" as const, label: "Nome", type: "text", autoComplete: "name", placeholder: "Seu nome" },
  { name: "email" as const, label: "E-mail", type: "email", autoComplete: "email", placeholder: "voce@empresa.com" },
  { name: "company" as const, label: "Empresa (opcional)", type: "text", autoComplete: "organization", placeholder: "Nome da empresa" },
  { name: "subject" as const, label: "Assunto", type: "text", autoComplete: "off", placeholder: "Ex: Dashboard de vendas" },
];

export default function Contact() {
  useDocumentTitle("Contato");
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactForm>({ resolver: zodResolver(contactSchema), mode: "onTouched" });

  const onSubmit = async (data: ContactForm) => {
    try {
      await sendContact(data);
      toast.success("Mensagem enviada", { description: "Obrigado pelo contato. Responderemos em até um dia útil." });
      setSent(true);
      reset();
    } catch {
      toast.error("Não foi possível enviar", { description: "Tente novamente ou escreva para " + contact.email });
    }
  };

  const onInvalid = () => toast.error("Verifique os campos", { description: "Alguns campos precisam de atenção." });

  const channels = [
    { icon: Mail, label: "E-mail", value: contact.email, href: `mailto:${contact.email}` },
    { icon: MessageCircle, label: "WhatsApp", value: contact.phone, href: contact.whatsapp },
    { icon: MapPin, label: "Localização", value: contact.city },
  ];

  return (
    <>
      <PageHeader
        label="Contato"
        title={
          <>
            Vamos montar o <span className="text-gradient">seu dashboard?</span>
          </>
        }
        intro="Conte quais números você precisa acompanhar. Respondemos com um diagnóstico gratuito e uma proposta sob medida."
      />

      <section className="container grid gap-10 py-section lg:grid-cols-12">
        <Reveal as="aside" className="space-y-4 lg:col-span-4">
          {channels.map((c) => {
            const Icon = c.icon;
            const content = (
              <>
                <Icon className="h-5 w-5 text-brand" aria-hidden />
                <div>
                  <p className="label">{c.label}</p>
                  <p className="mt-1 text-sm">{c.value}</p>
                </div>
              </>
            );
            return c.href ? (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="card flex items-start gap-4 p-5 transition-colors hover:border-brand/50"
              >
                {content}
              </a>
            ) : (
              <div key={c.label} className="card flex items-start gap-4 p-5">{content}</div>
            );
          })}
          <div className="card p-5">
            <p className="label">Horário</p>
            <p className="mt-1 text-sm">{contact.hours}</p>
            <ul className="mt-5 flex flex-wrap gap-4 font-mono text-xs">
              {contact.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-muted transition-colors hover:text-brand">{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-8" delay={120}>
          <div className="card p-6 md:p-10">
            {sent ? (
              <div role="status" className="py-10 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-brand" aria-hidden />
                <p className="mt-6 font-display text-3xl font-semibold">Mensagem recebida!</p>
                <p className="mt-3 text-muted">Em breve entraremos em contato.</p>
                <Button variant="outline" className="mt-8" onClick={() => setSent(false)}>
                  Enviar outra mensagem
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate className="space-y-6" aria-label="Formulário de contato">
                <div className="grid gap-6 md:grid-cols-2">
                  {fields.map((f) => (
                    <div key={f.name}>
                      <Label htmlFor={f.name}>{f.label}</Label>
                      <Input
                        id={f.name}
                        type={f.type}
                        autoComplete={f.autoComplete}
                        placeholder={f.placeholder}
                        aria-invalid={!!errors[f.name]}
                        aria-describedby={errors[f.name] ? `${f.name}-erro` : undefined}
                        {...register(f.name)}
                      />
                      {errors[f.name] && (
                        <p id={`${f.name}-erro`} role="alert" className="mt-2 text-xs text-destructive">{errors[f.name]?.message}</p>
                      )}
                    </div>
                  ))}
                </div>
                <div>
                  <Label htmlFor="message">Mensagem</Label>
                  <Textarea
                    id="message"
                    placeholder="Quais áreas e indicadores você quer acompanhar? Onde estão os dados hoje (Excel, ERP, CRM)?"
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-erro" : undefined}
                    {...register("message")}
                  />
                  {errors.message && (
                    <p id="message-erro" role="alert" className="mt-2 text-xs text-destructive">{errors.message.message}</p>
                  )}
                </div>
                <div className="flex flex-col-reverse items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-xs text-xs leading-relaxed text-muted">Seus dados são usados apenas para responder a esta mensagem.</p>
                  <Button type="submit" size="lg" disabled={isSubmitting} aria-busy={isSubmitting}>
                    {isSubmitting ? "Enviando..." : "Enviar mensagem"}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </section>
    </>
  );
}
