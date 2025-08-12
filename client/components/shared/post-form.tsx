"use client";

import * as React from "react";
import { useForm, FormProvider, useFormContext } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Loading } from "../ui/loading";

// Define the Zod schema for the post form
const postFormSchema = z.object({
  title: z.string().min(1, "Title is required"),
  content: z.string().min(1, "Content is required"),
});

export type PostPayload = z.infer<typeof postFormSchema>;

type PostFormProps = {
  defaultValues?: Partial<PostPayload>;
  onSubmit: (values: PostPayload) => Promise<void>;
  className?: string;
  children?: React.ReactNode;
  resetStrategy: "fieldAndStateReset" | "OnlyStateReset" | "none";
};

export function PostForm({
  defaultValues,
  onSubmit,
  className,
  children,
  resetStrategy,
}: PostFormProps) {
  const methods = useForm<PostPayload>({
    resolver: zodResolver(postFormSchema),
    defaultValues: {
      title: defaultValues?.title || "",
      content: defaultValues?.content || "",
    },
    mode: "onChange",
  });

  const { handleSubmit } = methods;

  const runResetStrategy = () => {
    switch (resetStrategy) {
      case "OnlyStateReset": {
        methods.reset(methods.getValues());
        return;
      }

      case "fieldAndStateReset": {
        methods.reset();
        return;
      }

      case "none":
      default: {
        return;
      }
    }
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={handleSubmit(async (values) => {
          await onSubmit(values);
          runResetStrategy();
        })}
        className={cn("space-y-4", className)}
        noValidate
      >
        {children}
      </form>
    </FormProvider>
  );
}

function PostFormButton({
  children,
  className,
  ...props
}: React.PropsWithChildren<React.ComponentProps<typeof Button>>) {
  const {
    formState: { isSubmitting, isValid, isDirty },
  } = useFormContext<PostPayload>();
  return (
    <Button
      type="submit"
      className={className}
      disabled={isSubmitting || props.disabled || !isValid || !isDirty}
      {...props}
    >
      {isSubmitting ? <Loading className="min-h-12" /> : children}
    </Button>
  );
}

function PostFormInput({
  name,
  label,
  ...props
}: {
  name: keyof PostPayload;
  label: string;
} & Omit<React.ComponentProps<typeof Input>, "name" | "ref">) {
  const {
    register,
    formState: { isSubmitting, errors },
  } = useFormContext<PostPayload>();
  const error = errors[name]?.message as string | undefined;
  return (
    <div className="space-y-0.5">
      <label htmlFor={name}>{label}</label>
      <Input id={name} {...register(name)} disabled={isSubmitting} {...props} />
      {error && <p className="text-sm text-destructive mt-1">{error}</p>}
    </div>
  );
}

function PostFormTextarea({
  name,
  label,
  ...props
}: {
  name: keyof PostPayload;
  label: string;
} & Omit<React.ComponentProps<typeof Textarea>, "name" | "ref">) {
  const {
    register,
    formState: { isSubmitting, errors },
  } = useFormContext<PostPayload>();
  const error = errors[name]?.message as string | undefined;
  return (
    <div className="space-y-0.5">
      <label htmlFor={name}>{label}</label>
      <Textarea
        id={name}
        {...register(name)}
        disabled={isSubmitting}
        {...props}
      />
      {error && <p className="text-sm text-destructive mt-1">{error}</p>}
    </div>
  );
}

PostForm.Button = PostFormButton;
PostForm.Input = PostFormInput;
PostForm.Textarea = PostFormTextarea;
