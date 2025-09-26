import { RegisterForm } from "@/components/register-form";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, type FormValues } from "./schema";
import { useMutation } from "@tanstack/react-query";
import { registerUser } from "./services";

const Register = () => {
  const form = useForm<FormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      role: "BUYER",
    },
  });

  const { reset } = form;

  const mutation = useMutation({
    mutationFn: registerUser,
    onSuccess: (data) => {
      console.log(data);
      reset();
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    mutation.mutate(data);
  };
  return <RegisterForm form={form} onSubmit={onSubmit} />;
};

export default Register;
