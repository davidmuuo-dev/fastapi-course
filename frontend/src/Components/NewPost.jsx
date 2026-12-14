import { useRef } from "react";
import mainApi from "../APIs";
import { getError } from "./utils/getError";
//import Button from "./Button";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
export default function DataPopup({
  setStateMessage,
  setOpenMessageModal,
  getPosts,
  setState,
  newPostOpen,
  setNewPostOpen,
}) {
  const newPost = useRef(null);
  async function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(newPost.current);
    const postData = Object.fromEntries(formData.entries());

    try {
      const response = await mainApi.post("/posts", postData);
      setStateMessage(`Post ${response.statusText} Succesfully`);
      setState("success");
      setNewPostOpen(false);
      setOpenMessageModal(true);
      getPosts();
    } catch (error) {
      getError(error);
    }
  }
  return (
    <>
      {" "}
      {newPostOpen && (
        <>
          <Dialog
            open={newPostOpen}
            onOpenChange={setNewPostOpen}
            className="flex flex-col justify-center bg-slate-500 items-center w-[80%] m-auto md:max-w-180 rounded-lg border border-blue-500 p-2 mt-5 z-999 backdrop-blur-lg"
          >
            <DialogContent>
              <DialogHeader>
                {" "}
                <DialogTitle className="font-bold underline text-gray-900/60">
                  Create New Post
                </DialogTitle>
                <DialogDescription>
                  Create your free account right away.
                </DialogDescription>
              </DialogHeader>

              <form
                onSubmit={handleSubmit}
                ref={newPost}
                className="w-full flex flex-col  gap-5 "
              >
                <FieldGroup>
                  <Field>
                    <Label htmlFor='title'>Title</Label>
                    <Input
                  required
                  name="title"
                />
                  </Field>
                  <Field>
                    <Label htmlFor='content'>Content</Label>
                    <Textarea
                  required
                  name="content"
                  placeholder="Post Content..."
                ></Textarea>
                  </Field>
                
                </FieldGroup>
                

                <DialogFooter>
                  <DialogClose
                    render={
                      <Button type="button" variant="outline">
                        Cancel
                      </Button>
                    }
                  />

                  <Button
                    type="submit"
                    variant=""
                  >
                    Submit
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </>
      )}{" "}
    </>
  );
}
