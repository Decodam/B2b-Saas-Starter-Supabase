/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { createProduct } from "@/services/user/product";
import { setActiveProduct } from "@/services/user/product";

export function AddProductDialog({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
}) {
  const [newName, setNewName] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  // reset when closed
  const handleClose = () => {
    if (loading) return;
    setNewName("");
    setNewDesc("");
    setErr(null);
    setOpen(false);
  };

  const handleCreate = async () => {
    if (!newName.trim()) {
      setErr("Product name is required.");
      return;
    }

    try {
      setLoading(true);
      setErr(null);

      const newId = await createProduct(newName, newDesc);

      if (!newId) {
        setErr("Something went wrong. Try again?");
        return;
      }

      await setActiveProduct(newId);

      handleClose();
    } catch (error: any) {
      console.error(error);
      setErr("Failed to create product. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="space-y-4">
        <DialogHeader>
          <DialogTitle>Create a New Product</DialogTitle>
          <DialogDescription>
            Give your product a name and (optionally) describe what it does.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          <Input
            placeholder="Product name"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            disabled={loading}
          />

          <Textarea
            placeholder="Description (optional)"
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            disabled={loading}
          />

          {err && (
            <p className="text-sm text-red-500 font-medium">
              {err}
            </p>
          )}

          <Button
            className="w-full"
            onClick={handleCreate}
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating...
              </>
            ) : (
              "Create Product"
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
