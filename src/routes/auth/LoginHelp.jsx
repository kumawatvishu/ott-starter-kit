import { Button, Card, Checkbox, Input, Navbar, NavbarItem } from "@nextui-org/react"
import { useState } from "react";
import { Link } from "react-router-dom";

export const LoginHelp = () => {
    const[check,setCheck] =useState(false)
    const handleCheckboxChange = (event) => {
        setCheck({
          selectedCheckbox: event.target.value,
        });
      };
    function handleLogin() { }
    return (
        <div className="flex justify-center p-4 height: 30px;">
            <Card className="p-4">
                <h4 className="font-bold text-large">Update password, email or phone</h4>
                <p className="text-tiny uppercase font-bold">How would you like to reset your password?</p>
                <div>
                    <input type="checkbox" value={check} checked={check} id="Email" name="Email" onChange={()=>handleCheckboxChange()} />
                    <label for="Email">Email</label>
                </div>
                <div>
                    <input type="checkbox" value={check} checked={check} id="Text Message (SMS)" onChange={() => selectOnlyThis("Text Message (SMS)")} />
                    <label for="Text Message (SMS)">Text Message (SMS)</label>
                </div>

                <p className="text-tiny uppercase font-bold">We will send you an email with instructions on how to reset your password.</p>
                <Input
                    className="p-4"
                    label="Email"
                    size="sm"
                    variant="bordered"
                    name="email"
                    onChange={(e) =>
                        setLoginCreds((prevState) => ({
                            ...prevState,
                            email: e.target.value,
                        }))
                    }
                />
                <Button onClick={handleLogin}>Email Me</Button>
                <Navbar>
                    <NavbarItem>
                        <Link color="foreground" to="/loginHelp">
                          I can't remember my email address or phone number.
                        </Link>
                    </NavbarItem>
                </Navbar>
            </Card>
        </div>

    )
}