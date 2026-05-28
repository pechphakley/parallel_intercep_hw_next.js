"use client";

import React, { useState, FormEvent } from "react";
import {
  Button,
  Label,
  Modal,
  ModalBody,
  ModalHeader,
  TextInput,
} from "flowbite-react";

export function CreateProductModalComponent() {
  // 1. Changed initial modal state to false (standard UX)
  const [isOpen, setIsOpen] = useState<boolean>(false);
  
  // 2. Bound states to proper variables instead of 'email'
  const [productTitle, setProductTitle] = useState<string>("");
  const [productDetails, setProductDetails] = useState<string>("");

  // 3. Consolidated reset handler
  const handleResetAndClose = () => {
    setProductTitle("");
    setProductDetails("");
    setIsOpen(false);
  };

  // 4. Added actual form submission logic
  const handleFormSubmission = (e: FormEvent) => {
    e.preventDefault();
    
    // Your submission payload logic lives here
    console.log("Submitting data:", { name: productTitle, description: productDetails });
    
    handleResetAndClose();
  };

  return (
    <>
      <Button 
        color="dark" 
        onClick={() => setIsOpen(true)}
        className="font-medium shadow-xs"
      >
        New Product
      </Button>

      <Modal 
        show={isOpen} 
        size="md" 
        onClose={handleResetAndClose} 
        popup
      >
        <ModalHeader />
        <ModalBody>
          {/* Wrap inside a semantic form element */}
          <form onSubmit={handleFormSubmission} className="flex flex-col gap-5">
            <header className="text-center">
              <h3 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white">
                Add Inventory Item
              </h3>
              <p className="text-xs text-zinc-400 mt-1">Fill out the product information below.</p>
            </header>

            {/* Product Name Field */}
            <div className="space-y-1.5">
              <Label htmlFor="product-name-input" className="text-xs font-semibold text-zinc-600">
                Product Title
              </Label>
              <TextInput
                id="product-name-input"
                placeholder="e.g. Wireless Mouse"
                value={productTitle}
                onChange={(e) => setProductTitle(e.target.value)}
                required
              />
            </div>

            {/* Product Description Field */}
            <div className="space-y-1.5">
              <Label htmlFor="product-desc-input" className="text-xs font-semibold text-zinc-600">
                Product Description
              </Label>
              <TextInput
                id="product-desc-input"
                placeholder="Brief details about the item..."
                value={productDetails}
                onChange={(e) => setProductDetails(e.target.value)}
                required
              />
            </div>

            {/* Actions Area */}
            <footer className="pt-2">
              <Button type="submit" color="blue" className="w-full">
                Save Product
              </Button>
            </footer>
          </form>
        </ModalBody>
      </Modal>
    </>
  );
}
