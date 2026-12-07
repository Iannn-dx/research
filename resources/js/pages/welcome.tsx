import AppLogoIcon from '@/components/app-logo-icon';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAppearance } from '@/hooks/use-appearance';
import { cn } from '@/lib/utils';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { Check, Moon, RotateCcw, Sun } from 'lucide-react';
import { FormEvent, useState } from 'react';

interface SurveyFormState {
    client_name: string;
    age: string;
    sex: string;
    client_type: string;
    client_type_other: string;
    group_member_count: string;
    institution_school: string;
    services: string[];
    other_service_details: string;
    ratings: Record<string, number>;
    comments: string;
    privacy_consent: boolean;
}

const SEX_OPTIONS = ['Female', 'Male', 'Prefer not to say'] as const;

const CLIENT_TYPES = [
    { value: 'individual', label: 'Individual Visitor' },
    { value: 'student', label: 'Student' },
    { value: 'researcher', label: 'Researcher / Scholar' },
    { value: 'group', label: 'Tour / Academic Group' },
    { value: 'other', label: 'Other' },
] as const;

const SERVICE_OPTIONS = [
    { code: 'exhibit_tour', label: 'Museum Exhibit & Gallery Tour' },
    { code: 'archival_research', label: 'Historical & Archival Research' },
    { code: 'library_access', label: 'Library & Rare Document Viewing' },
    { code: 'guided_tour', label: 'Guided Educational Tour' },
    { code: 'heritage_inquiry', label: 'Cultural / Heritage Consultation' },
    { code: 'other', label: 'Other Service' },
] as const;

const SATISFACTION_CRITERIA = [
    {
        code: 'responsiveness',
        label: 'Responsiveness',
        description: 'Promptness and willingness of museum and research staff to assist.',
    },
    {
        code: 'reliability',
        label: 'Reliability & Accuracy',
        description: 'Quality, accuracy, and availability of exhibits and archival records.',
    },
    {
        code: 'facilities',
        label: 'Access & Facilities',
        description: 'Cleanliness, lighting, ventilation, and comfort of galleries and study spaces.',
    },
    {
        code: 'communication',
        label: 'Communication',
        description: 'Clarity of exhibit signage, archival guidance, and staff explanations.',
    },
    {
        code: 'courtesy',
        label: 'Courtesy & Integrity',
        description: 'Respectful, welcoming, and professional conduct throughout your visit.',
    },
    {
        code: 'overall',
        label: 'Overall Experience',
        description: 'Overall satisfaction with the Historical and Research Center — Cagayan Museum.',
    },
] as const;

const RATING_SCALE = [
    { value: 1, label: 'Poor' },
    { value: 2, label: 'Fair' },
    { value: 3, label: 'Good' },
    { value: 4, label: 'Very Good' },
    { value: 5, label: 'Excellent' },
] as const;

const INITIAL_FORM: SurveyFormState = {
    client_name: '',
    age: '',
    sex: '',
    client_type: '',
    client_type_other: '',
    group_member_count: '',
    institution_school: '',
    services: [],
    other_service_details: '',
    ratings: {},
    comments: '',
    privacy_consent: false,
};

function SectionHeading({ index, title, subtitle }: { index: string; title: string; subtitle: string }) {
    return (
        <div className="mb-6 border-b border-border pb-3">
            <span className="text-muted-foreground font-mono text-[11px] tracking-[0.2em] uppercase">{index}</span>
            <h2 className="mt-1 font-serif text-2xl tracking-tight text-foreground">{title}</h2>
            <p className="text-muted-foreground mt-0.5 text-sm">{subtitle}</p>
        </div>
    );
}

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;
    const { appearance, updateAppearance } = useAppearance();
    const [form, setForm] = useState<SurveyFormState>(INITIAL_FORM);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [submitted, setSubmitted] = useState(false);

    const isDark =
        appearance === 'dark' ||
        (appearance === 'system' && typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches);

    const toggleService = (code: string) => {
        setForm((prev) => {
            const exists = prev.services.includes(code);
            return {
                ...prev,
                services: exists ? prev.services.filter((s) => s !== code) : [...prev.services, code],
            };
        });
        setErrors((prev) => {
            const next = { ...prev };
            delete next.services;
            return next;
        });
    };

    const setRating = (criterionCode: string, value: number) => {
        setForm((prev) => ({
            ...prev,
            ratings: { ...prev.ratings, [criterionCode]: value },
        }));
        setErrors((prev) => {
            const next = { ...prev };
            delete next[`rating_${criterionCode}`];
            return next;
        });
    };

    const validate = (): Record<string, string> => {
        const nextErrors: Record<string, string> = {};

        if (!form.client_name.trim()) nextErrors.client_name = 'Please enter your name.';
        if (!form.sex) nextErrors.sex = 'Please select an option.';
        if (!form.client_type) nextErrors.client_type = 'Please select your visitor category.';
        if (form.client_type === 'other' && !form.client_type_other.trim()) {
            nextErrors.client_type_other = 'Please specify your visitor category.';
        }
        if (form.services.length === 0) nextErrors.services = 'Select at least one service availed.';

        for (const criterion of SATISFACTION_CRITERIA) {
            if (!form.ratings[criterion.code]) {
                nextErrors[`rating_${criterion.code}`] = 'Please select a rating.';
            }
        }

        if (!form.privacy_consent) {
            nextErrors.privacy_consent = 'Consent is required to submit this evaluation.';
        }

        return nextErrors;
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        setErrors({});
        setSubmitted(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleReset = () => {
        setForm(INITIAL_FORM);
        setErrors({});
        setSubmitted(false);
    };

    const averageScore =
        Object.keys(form.ratings).length > 0
            ? (Object.values(form.ratings).reduce((sum, val) => sum + val, 0) / Object.keys(form.ratings).length).toFixed(2)
            : '0.00';

    return (
        <>
            <Head title="Client Satisfaction Survey" />

            <div className="bg-background text-foreground min-h-screen">
                {/* Minimalist Header Bar */}
                <header className="border-border bg-background/95 sticky top-0 z-20 border-b backdrop-blur-xs">
                    <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
                        <div className="flex items-center gap-3">
                            <div className="border-foreground flex size-9 items-center justify-center border">
                                <AppLogoIcon className="size-5" />
                            </div>
                            <div className="leading-tight">
                                <p className="text-xs font-semibold tracking-[0.14em] uppercase">Cagayan Museum</p>
                                <p className="text-muted-foreground text-[11px] tracking-wider uppercase">
                                    Historical &amp; Research Center
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => updateAppearance(isDark ? 'light' : 'dark')}
                                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                                className="border-border hover:border-foreground inline-flex h-8 items-center gap-1.5 border px-2.5 text-xs font-medium tracking-wide uppercase transition-colors"
                            >
                                {isDark ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
                                <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
                            </button>

                            {auth.user ? (
                                <Link
                                    href={route('dashboard')}
                                    className="border-foreground bg-foreground text-background inline-flex h-8 items-center border px-3 text-xs font-medium tracking-wide uppercase transition-opacity hover:opacity-85"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <Link
                                    href={route('login')}
                                    className="border-border hover:border-foreground inline-flex h-8 items-center border px-3 text-xs font-medium tracking-wide uppercase transition-colors"
                                >
                                    Staff Login
                                </Link>
                            )}
                        </div>
                    </div>
                </header>

                {/* Main Survey Container */}
                <main className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
                    {/* Hero / Title Plaque */}
                    <section className="border-foreground mb-12 border-b pb-10">
                        <div className="text-muted-foreground mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.18em] uppercase">
                            <span>Client Feedback Ledger</span>
                            <span>Form No. HRC-CM-CSS</span>
                        </div>
                        <h1 className="font-serif text-4xl leading-[1.08] tracking-tight sm:text-5xl">
                            Client Satisfaction Survey
                        </h1>
                        <p className="text-muted-foreground mt-4 max-w-xl text-sm leading-relaxed sm:text-base">
                            Thank you for visiting the Historical and Research Center — Cagayan Museum. Your feedback helps us
                            preserve our collections and improve research and visitor services.
                        </p>
                    </section>

                    {submitted ? (
                        <section className="border-foreground border p-8 sm:p-10">
                            <div className="mb-6 flex items-center gap-3">
                                <div className="bg-foreground text-background flex size-8 items-center justify-center">
                                    <Check className="size-4 stroke-[2.5]" />
                                </div>
                                <span className="font-mono text-xs tracking-[0.18em] uppercase">Evaluation Recorded</span>
                            </div>

                            <h2 className="font-serif text-3xl tracking-tight">Thank you for your feedback.</h2>
                            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                                Your response for the Historical and Research Center — Cagayan Museum has been prepared.
                            </p>

                            <dl className="border-border mt-8 grid grid-cols-1 gap-4 border-t border-b py-6 text-sm sm:grid-cols-3">
                                <div>
                                    <dt className="text-muted-foreground font-mono text-[11px] uppercase">Visitor</dt>
                                    <dd className="mt-1 font-medium">{form.client_name}</dd>
                                </div>
                                <div>
                                    <dt className="text-muted-foreground font-mono text-[11px] uppercase">Services Availed</dt>
                                    <dd className="mt-1 font-medium">{form.services.length} selected</dd>
                                </div>
                                <div>
                                    <dt className="text-muted-foreground font-mono text-[11px] uppercase">Mean Rating</dt>
                                    <dd className="mt-1 font-mono font-medium">{averageScore} / 5.00</dd>
                                </div>
                            </dl>

                            <div className="mt-8">
                                <Button type="button" variant="outline" onClick={handleReset} className="rounded-none uppercase">
                                    <RotateCcw className="size-3.5" />
                                    Submit Another Response
                                </Button>
                            </div>
                        </section>
                    ) : (
                        <form onSubmit={handleSubmit} noValidate className="space-y-14">
                            {/* Section 01: Visitor Profile */}
                            <section>
                                <SectionHeading
                                    index="01 / Visitor Profile"
                                    title="Client Information"
                                    subtitle="Tell us a little about yourself and the nature of your visit."
                                />

                                <div className="grid gap-6 sm:grid-cols-12">
                                    <div className="space-y-2 sm:col-span-8">
                                        <Label htmlFor="client_name" className="text-xs tracking-wider uppercase">
                                            Full Name <span className="text-muted-foreground">*</span>
                                        </Label>
                                        <Input
                                            id="client_name"
                                            value={form.client_name}
                                            onChange={(e) => {
                                                setForm((p) => ({ ...p, client_name: e.target.value }));
                                                setErrors((p) => {
                                                    const next = { ...p };
                                                    delete next.client_name;
                                                    return next;
                                                });
                                            }}
                                            placeholder="Juan Dela Cruz"
                                            className="rounded-none"
                                        />
                                        {errors.client_name && <p className="text-foreground text-xs underline">{errors.client_name}</p>}
                                    </div>

                                    <div className="space-y-2 sm:col-span-4">
                                        <Label htmlFor="age" className="text-xs tracking-wider uppercase">
                                            Age
                                        </Label>
                                        <Input
                                            id="age"
                                            type="number"
                                            min={1}
                                            max={120}
                                            value={form.age}
                                            onChange={(e) => setForm((p) => ({ ...p, age: e.target.value }))}
                                            placeholder="Optional"
                                            className="rounded-none"
                                        />
                                    </div>

                                    <div className="space-y-2 sm:col-span-12">
                                        <Label className="text-xs tracking-wider uppercase">
                                            Sex <span className="text-muted-foreground">*</span>
                                        </Label>
                                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                                            {SEX_OPTIONS.map((option) => {
                                                const active = form.sex === option;
                                                return (
                                                    <button
                                                        key={option}
                                                        type="button"
                                                        onClick={() => {
                                                            setForm((p) => ({ ...p, sex: option }));
                                                            setErrors((p) => {
                                                                const next = { ...p };
                                                                delete next.sex;
                                                                return next;
                                                            });
                                                        }}
                                                        className={cn(
                                                            'border px-4 py-2.5 text-left text-sm transition-colors',
                                                            active
                                                                ? 'border-foreground bg-foreground text-background font-medium'
                                                                : 'border-border hover:border-foreground bg-background text-foreground',
                                                        )}
                                                    >
                                                        {option}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                        {errors.sex && <p className="text-foreground text-xs underline">{errors.sex}</p>}
                                    </div>

                                    <div className="space-y-2 sm:col-span-12">
                                        <Label className="text-xs tracking-wider uppercase">
                                            Type of Client <span className="text-muted-foreground">*</span>
                                        </Label>
                                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                                            {CLIENT_TYPES.map((type) => {
                                                const active = form.client_type === type.value;
                                                return (
                                                    <button
                                                        key={type.value}
                                                        type="button"
                                                        onClick={() => {
                                                            setForm((p) => ({ ...p, client_type: type.value }));
                                                            setErrors((p) => {
                                                                const next = { ...p };
                                                                delete next.client_type;
                                                                return next;
                                                            });
                                                        }}
                                                        className={cn(
                                                            'flex items-center justify-between border px-4 py-2.5 text-left text-sm transition-colors',
                                                            active
                                                                ? 'border-foreground bg-foreground text-background font-medium'
                                                                : 'border-border hover:border-foreground bg-background text-foreground',
                                                        )}
                                                    >
                                                        <span>{type.label}</span>
                                                        <span
                                                            className={cn(
                                                                'size-2 border',
                                                                active ? 'border-background bg-background' : 'border-muted-foreground',
                                                            )}
                                                        />
                                                    </button>
                                                );
                                            })}
                                        </div>
                                        {errors.client_type && <p className="text-foreground text-xs underline">{errors.client_type}</p>}
                                    </div>

                                    {form.client_type === 'other' && (
                                        <div className="space-y-2 sm:col-span-12">
                                            <Label htmlFor="client_type_other" className="text-xs tracking-wider uppercase">
                                                Please Specify Client Type <span className="text-muted-foreground">*</span>
                                            </Label>
                                            <Input
                                                id="client_type_other"
                                                value={form.client_type_other}
                                                onChange={(e) => {
                                                    setForm((p) => ({ ...p, client_type_other: e.target.value }));
                                                    setErrors((p) => {
                                                        const next = { ...p };
                                                        delete next.client_type_other;
                                                        return next;
                                                    });
                                                }}
                                                placeholder="e.g. LGU Official, Media, Donor"
                                                className="rounded-none"
                                            />
                                            {errors.client_type_other && (
                                                <p className="text-foreground text-xs underline">{errors.client_type_other}</p>
                                            )}
                                        </div>
                                    )}

                                    {form.client_type === 'group' && (
                                        <div className="space-y-2 sm:col-span-4">
                                            <Label htmlFor="group_member_count" className="text-xs tracking-wider uppercase">
                                                Group Size
                                            </Label>
                                            <Input
                                                id="group_member_count"
                                                type="number"
                                                min={2}
                                                value={form.group_member_count}
                                                onChange={(e) => setForm((p) => ({ ...p, group_member_count: e.target.value }))}
                                                placeholder="No. of members"
                                                className="rounded-none"
                                            />
                                        </div>
                                    )}

                                    <div className={cn('space-y-2', form.client_type === 'group' ? 'sm:col-span-8' : 'sm:col-span-12')}>
                                        <Label htmlFor="institution_school" className="text-xs tracking-wider uppercase">
                                            Institution / School / Organization
                                        </Label>
                                        <Input
                                            id="institution_school"
                                            value={form.institution_school}
                                            onChange={(e) => setForm((p) => ({ ...p, institution_school: e.target.value }))}
                                            placeholder="Optional"
                                            className="rounded-none"
                                        />
                                    </div>
                                </div>
                            </section>

                            {/* Section 02: Services Availed */}
                            <section>
                                <SectionHeading
                                    index="02 / Services Availed"
                                    title="Purpose of Visit"
                                    subtitle="Select all services you accessed at the museum or research center."
                                />

                                <div className="divide-border border-border divide-y border">
                                    {SERVICE_OPTIONS.map((service) => {
                                        const checked = form.services.includes(service.code);
                                        return (
                                            <label
                                                key={service.code}
                                                className={cn(
                                                    'flex cursor-pointer items-center justify-between gap-4 px-4 py-3.5 transition-colors',
                                                    checked ? 'bg-secondary' : 'hover:bg-muted/50',
                                                )}
                                            >
                                                <div className="flex items-center gap-3.5">
                                                    <Checkbox
                                                        checked={checked}
                                                        onCheckedChange={() => toggleService(service.code)}
                                                        className="rounded-none"
                                                    />
                                                    <span className="text-sm font-medium">{service.label}</span>
                                                </div>
                                                <span className="text-muted-foreground font-mono text-[10px] tracking-widest uppercase">
                                                    {checked ? 'Selected' : '—'}
                                                </span>
                                            </label>
                                        );
                                    })}
                                </div>
                                {errors.services && <p className="text-foreground mt-2 text-xs underline">{errors.services}</p>}

                                {form.services.includes('other') && (
                                    <div className="mt-4 space-y-2">
                                        <Label htmlFor="other_service_details" className="text-xs tracking-wider uppercase">
                                            Other Service Details
                                        </Label>
                                        <Input
                                            id="other_service_details"
                                            value={form.other_service_details}
                                            onChange={(e) => setForm((p) => ({ ...p, other_service_details: e.target.value }))}
                                            placeholder="Briefly describe the service availed"
                                            className="rounded-none"
                                        />
                                    </div>
                                )}
                            </section>

                            {/* Section 03: Satisfaction Matrix */}
                            <section>
                                <SectionHeading
                                    index="03 / Service Evaluation"
                                    title="Satisfaction Criteria"
                                    subtitle="Rate each dimension from 1 (Poor) to 5 (Excellent)."
                                />

                                {/* Scale Legend */}
                                <div className="border-border mb-6 hidden grid-cols-5 border sm:grid">
                                    {RATING_SCALE.map((scale) => (
                                        <div
                                            key={scale.value}
                                            className="border-border border-r px-3 py-2 text-center last:border-r-0"
                                        >
                                            <span className="font-mono text-xs font-semibold">{scale.value}</span>
                                            <span className="text-muted-foreground ml-1.5 text-xs">{scale.label}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="divide-border border-border divide-y border-t border-b">
                                    {SATISFACTION_CRITERIA.map((criterion, idx) => {
                                        const currentRating = form.ratings[criterion.code];
                                        const errorKey = `rating_${criterion.code}`;
                                        return (
                                            <div key={criterion.code} className="py-5">
                                                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                                                    <div className="max-w-md">
                                                        <div className="flex items-baseline gap-2">
                                                            <span className="text-muted-foreground font-mono text-xs">
                                                                {String(idx + 1).padStart(2, '0')}
                                                            </span>
                                                            <h3 className="text-sm font-medium">{criterion.label}</h3>
                                                        </div>
                                                        <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
                                                            {criterion.description}
                                                        </p>
                                                    </div>

                                                    <div
                                                        className="flex shrink-0 items-center gap-1.5"
                                                        role="radiogroup"
                                                        aria-label={criterion.label}
                                                    >
                                                        {RATING_SCALE.map((scale) => {
                                                            const selected = currentRating === scale.value;
                                                            return (
                                                                <button
                                                                    key={scale.value}
                                                                    type="button"
                                                                    role="radio"
                                                                    aria-checked={selected}
                                                                    title={`${scale.value} — ${scale.label}`}
                                                                    onClick={() => setRating(criterion.code, scale.value)}
                                                                    className={cn(
                                                                        'flex size-10 items-center justify-center border font-mono text-sm transition-colors',
                                                                        selected
                                                                            ? 'border-foreground bg-foreground text-background font-semibold'
                                                                            : 'border-border hover:border-foreground bg-background text-foreground',
                                                                    )}
                                                                >
                                                                    {scale.value}
                                                                </button>
                                                            );
                                                        })}
                                                    </div>
                                                </div>
                                                {errors[errorKey] && (
                                                    <p className="text-foreground mt-2 text-xs underline">{errors[errorKey]}</p>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </section>

                            {/* Section 04: Comments & Consent */}
                            <section>
                                <SectionHeading
                                    index="04 / Remarks & Consent"
                                    title="Additional Feedback"
                                    subtitle="Share observations, commendations, or suggestions for improvement."
                                />

                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="comments" className="text-xs tracking-wider uppercase">
                                            Comments / Suggestions
                                        </Label>
                                        <textarea
                                            id="comments"
                                            rows={4}
                                            value={form.comments}
                                            onChange={(e) => setForm((p) => ({ ...p, comments: e.target.value }))}
                                            placeholder="Write your comments here..."
                                            className="border-input bg-background placeholder:text-muted-foreground focus-visible:ring-ring w-full border px-3 py-2.5 text-sm focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-hidden"
                                        />
                                    </div>

                                    <div className="border-border border p-4">
                                        <label className="flex cursor-pointer items-start gap-3">
                                            <Checkbox
                                                checked={form.privacy_consent}
                                                onCheckedChange={(checked) => {
                                                    setForm((p) => ({ ...p, privacy_consent: checked === true }));
                                                    setErrors((p) => {
                                                        const next = { ...p };
                                                        delete next.privacy_consent;
                                                        return next;
                                                    });
                                                }}
                                                className="mt-0.5 rounded-none"
                                            />
                                            <span className="text-muted-foreground text-xs leading-relaxed">
                                                I consent to the collection and processing of the information provided in this survey
                                                for service evaluation and archival reporting by the Historical and Research Center —
                                                Cagayan Museum, in accordance with applicable data privacy standards.
                                            </span>
                                        </label>
                                        {errors.privacy_consent && (
                                            <p className="text-foreground mt-2 text-xs underline">{errors.privacy_consent}</p>
                                        )}
                                    </div>

                                    <div className="flex flex-col-reverse items-stretch justify-between gap-3 pt-2 sm:flex-row sm:items-center">
                                        <button
                                            type="button"
                                            onClick={handleReset}
                                            className="text-muted-foreground hover:text-foreground text-xs tracking-wider uppercase underline underline-offset-4 transition-colors"
                                        >
                                            Clear Form
                                        </button>
                                        <Button
                                            type="submit"
                                            size="lg"
                                            className="rounded-none px-8 text-xs tracking-[0.16em] uppercase"
                                        >
                                            Submit Evaluation
                                        </Button>
                                    </div>
                                </div>
                            </section>
                        </form>
                    )}
                </main>

                {/* Minimalist Footer */}
                <footer className="border-border mt-12 border-t">
                    <div className="text-muted-foreground mx-auto flex max-w-3xl flex-col justify-between gap-2 px-6 py-6 text-xs sm:flex-row sm:items-center">
                        <span>Historical &amp; Research Center — Cagayan Museum</span>
                        <span className="font-mono text-[11px] uppercase">Client Satisfaction Survey</span>
                    </div>
                </footer>
            </div>
        </>
    );
}
