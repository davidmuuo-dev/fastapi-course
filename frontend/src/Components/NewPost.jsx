import { useRef, useState } from "react";
import mainApi from "../APIs";
import { getError } from "./utils/getError";
//import Button from "./Button";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Loader } from "@/components/motion/loader";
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
import {
  Field,
  FieldGroup,
  FieldTitle,
  FieldDescription,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FileUpload } from "@/components/motion/file-upload";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectLabel,
} from "@/components/ui/select";
import { useCurrentUser } from "@/UserContext";
import { useNavigate } from "react-router";
import AlertModal from "./AlertModal";
import { EditIcon } from "lucide-react";
import { usePostsContext } from "./utils/PostsContext.jsx";
export default function DataPopup() {
  const newPost = useRef(null);
  const items = [
    { label: "Select a tag for your post.", value: null },
    { label: "Developers", value: "developers" },
    { label: "Cybersecurity", value: "cybersecurity" },
  ];
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { fetchUser } = useCurrentUser();
  const [fileItems, setFileItems] = useState([]);
  const [coverPhoto, setCoverPhoto] = useState(null); // Holds the actual File for your form submit
  const previewUrl = coverPhoto ? URL.createObjectURL(coverPhoto) : null;
  const [tags, setTags] = useState("");
  const [openDialog, setOpenDialog] = useState(false);
  const submitBtn = useRef(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const { getPosts } = usePostsContext();
  const [submitting, setSubmitting] = useState(false);
  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg(null); // Clear previous errors on retry
    setSubmitting(true);
    const formData = new FormData(newPost.current);
    if (coverPhoto) {
      formData.set("coverphoto", coverPhoto);
    }
    if (tags) {
      formData.set("tags", tags);
    }

    try {
      const response = await mainApi.post("/posts", formData);
      if (response.status === 201) {
        newPost.current?.reset();
        setCoverPhoto(null);
        setFileItems([]);
        setTags("");
        setOpenDialog(false);
        setOpen(true);
        fetchUser();
        getPosts();
        navigate("/posts");
      } else if (response.status === 403 || response.status === 401) {
        navigate("/login");
      } else {
        throw new Error("Failed to create post");
      }
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 403) {
        navigate("/login");
        return;
      }
      const errorMessage = getError(error);
      setErrorMsg(errorMessage);
    } finally {
      setSubmitting(false);
    }
  }
  return (
    <div>
      <AlertModal
        variant="success"
        open={open}
        setOpen={setOpen}
        alertTitle="Post Created Successfully"
        alertDescription="Your post has been created successfully."
      />
      {errorMsg && (
        <AlertModal
          variant="destructive"
          open={!!errorMsg}
          setOpen={() => setErrorMsg(null)}
          alertTitle="Failed to create post"
          alertDescription={errorMsg}
        />
      )}
      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogTrigger render={<Button variant="ghost">New Post</Button>} />
        <DialogContent className="max-h-full overflow-scroll">
          <DialogHeader>
            <DialogTitle className="flex gap-1 items-center">
              <EditIcon className="stroke-1" />
              Post editor
            </DialogTitle>
          </DialogHeader>
          <Separator />
          <DialogHeader>
            <DialogTitle className="text-4xl">Create a post</DialogTitle>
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
                <FieldTitle>Tags</FieldTitle>
                <Select value={tags} onValueChange={setTags} items={items}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Tags</SelectLabel>
                      {items.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
              <Field>
                <div className="flex justify-between">
                  <FieldTitle>Cover Image</FieldTitle>
                  <FieldDescription>Optional</FieldDescription>
                </div>
                {previewUrl && (
                  <img
                    src={previewUrl}
                    alt="Cover preview"
                    className="aspect-ratio w-full rounded-xl object-cover border border-border"
                  />
                )}
                <FileUpload
                  value={fileItems}
                  maxFiles={1}
                  accept="image/*"
                  onValueChange={(newItems) => {
                    const updated = newItems.map((item) => ({
                      ...item,
                      status: "success", // Stops the spinning loader icon
                      progress: 100,
                      preview:
                        item.preview ||
                        (item.file
                          ? URL.createObjectURL(item.file)
                          : undefined),
                    }));

                    setFileItems(updated);
                    setCoverPhoto(updated[0]?.file ?? null);
                  }}
                  title="Upload cover photo"
                  description="PNG, JPG, or WEBP"
                />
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

              <Button
                ref={submitBtn}
                type="submit"
                disabled={submitting}
                className="flex items-center gap-2"
              >
                Submit
                {submitting && (
                  <Loader
                    variant="dots"
                    size={20}
                    className="text-primary-foreground"
                  />
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
