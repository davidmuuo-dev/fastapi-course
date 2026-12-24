import { useRef } from "react";
import mainApi from "../APIs";
import { getError } from "./utils/getError";
//import Button from "./Button";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { EditIcon } from "lucide-react";
export default function DataPopup({
  setStateMessage,
  setOpenMessageModal,
  getPosts,
  setState,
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
      <Dialog className='w-[85%]'>
        <DialogTrigger>
          <Button variant="ghost">New Post</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex gap-1 items-center">
              <EditIcon className="stroke-1" />
              Post editor
            </DialogTitle>
          </DialogHeader>
          <Separator />
          <DialogHeader>
            <DialogTitle className='text-4xl'>Create a post</DialogTitle>
            <DialogDescription>
              Share what you're learning with the DevLog community.
            </DialogDescription>
          </DialogHeader>
          <form
            onSubmit={handleSubmit}
            ref={newPost}
            className="w-full flex flex-col  gap-5 "
          >
            <FieldGroup>
              <Field>
                <Label htmlFor="title">Title</Label>
                <Input required name="title" />
              </Field>
              <Field>
                <Label htmlFor="content">Content</Label>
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

              <Button type="submit">Submit</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
