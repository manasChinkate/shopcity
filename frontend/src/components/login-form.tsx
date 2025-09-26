import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { type UseFormReturn } from "react-hook-form";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import type { FormValues } from "@/pages/auth/register/schema";

type props = {
  className?: string;
  form: UseFormReturn<FormValues>;
  onSubmit: (values: FormValues) => void;
};

export function LoginForm({ className, form, onSubmit }: props) {
  const { handleSubmit, watch } = form;
  console.log(watch());
  return (
    <Form {...form}>
      <div className={cn("flex flex-col gap-6", className)}>
        <Card className="overflow-hidden p-0">
          <CardContent className="mx-auto min-w-xl">
            <form className="p-6 md:p-8" onSubmit={handleSubmit(onSubmit)}>
              <div className="flex flex-col gap-6">
                <div className="flex flex-col items-center text-center">
                  <h1 className="text-2xl font-bold">Welcome back</h1>
                  <p className="text-muted-foreground text-balance">
                    Register as Buyer or Seller
                  </p>
                </div>

                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Manas" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="m@gmail.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input placeholder="********" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Select your role</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          value={field.value}
                          className="flex gap-4 mt-3"
                        >
                          {/* BUYER */}
                          <FormItem className="flex-1">
                            <FormControl>
                              <RadioGroupItem
                                value="BUYER"
                                id="buyer"
                                className="peer hidden "
                              />
                            </FormControl>
                            <FormLabel
                              htmlFor="buyer"
                              className="flex cursor-pointer items-center justify-center rounded-xl  p-4 border text-center peer-checked:border-amber-500 "
                            >
                              BUYER
                            </FormLabel>
                          </FormItem>

                          {/* SELLER */}
                          <FormItem className="flex-1">
                            <FormControl>
                              <RadioGroupItem
                                value="SELLER"
                                id="seller"
                                className="peer hidden"
                              />
                            </FormControl>
                            <FormLabel
                              htmlFor="seller"
                              className="flex cursor-pointer items-center justify-center rounded-xl border p-4 text-center"
                            >
                              SELLER
                            </FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full">
                  Register
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
        {/* <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
          By clicking continue, you agree to our{" "}
          <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
        </div> */}
      </div>
    </Form>
  );
}
