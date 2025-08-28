import { Button, Card, CardBody, Input } from "@nextui-org/react"
import React, { useRef } from "react";
import { useForm } from "react-hook-form";
import { myAxios } from "../../utils/axios";


export const SignUp = () => {
    const { login } = useAuth();
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors }
    } = useForm();
    const passwordValue=watch("password")
    const [error, setError] = React.useState(null);
    const onSubmit = (data) => {
        
        myAxios
            .post("/signup", {
                ...data,
            })
            .then((response) => {
                console.log("user");
                console.log("response from signup is: ", response)
               login(response.data.user);
            })
            .catch((error) => {
                console.log("error of signup response is: ", error)
                if (error.status === 401) {
                    alert(error.message);
                    setError({
                        message: "Invalid login credentials",
                    });
                }
                else if(error.status===500){
                    setError({
                        message: "Already Exist"
                    })
                }
                else {
                    setError(error);
                }
                setTimeout(() => setError(null), 3000);
            });
    };
    console.log("error consists: ", error);
    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className="flex justify-center p-4 height: 30px;">
                
                <Card className=" p-4">
                    <h1>Sign Up</h1>
                    <Input
                        className="p-4"
                        label="name"
                        size="sm"
                        variant="bordered"
                        {...register("name", {
                            required: true,
                            maxLength: 20,
                            pattern: /^[A-Za-z]+$/i
                        })}
                        
                    />
                    {errors?.name?.type === "required" && <p>This field is required</p>}
                    {errors?.name?.type === "maxLength" && (
                        <p>Name cannot exceed 20 characters</p>
                    )}
                    {errors?.name?.type === "pattern" && (
                        <p>Alphabetical characters only</p>
                    )}
                    <Input
                        className="p-4"
                        label="email"
                        size="sm"
                        variant="bordered"
                        {...register('email', {
                            required: true,
                            validate: {
                                matchPattern: (v) =>
                                    /^\w+([.-]?\w+)@\w+([.-]?\w+)(\.\w{2,3})+$/.test(v) ||
                                    "Email address must be a valid address",
                            },
                        })}
                        
                    />
                    {errors.email?.message && (
                        <small>{errors.email.message}</small>
                    )}
                    {errors?.email?.type === "required" && <p>This field is required</p>}
                    <Input
                        className="p-4"
                        label="password"
                        size="sm"
                        variant="bordered"
                        type="password"
                        {...register("password", {
                            required: {value: true, message: "This field is required"},
                            minLength: {value: 6, message: "Minimum 6 characters required"},
                        })}
                        
                    />
                    {errors?.password && <p>{errors?.password.message}</p>}
                    <Input
                        className="p-4"
                        label="confirmPassword"
                        size="sm"
                        variant="bordered"
                        type="password"
                        {...register("confirmPassword", {
                            validate:  value =>
                                value === passwordValue || "The passwords do not match"
                                
                        })}
                    
                    />
                    {errors?.confirmPassword && <p>{errors?.confirmPassword.message}</p>}
                    {error && (
                        <Card>
                            <CardBody>
                                <p>{JSON.stringify(error.message)}.</p>
                            </CardBody>
                        </Card>
                    )}
                    <Button type="submit">Login</Button>
                </Card>
            </div>
        </form>
    )
}
import { useAuth } from "../../providers/AuthProvider/hooks";
