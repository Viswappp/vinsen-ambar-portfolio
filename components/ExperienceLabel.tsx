"use client";

import type { ComponentPropsWithoutRef } from "react";

export function ExperienceLabel(props: ComponentPropsWithoutRef<"label">) {
  return (
    <label
      {...props}
      onClick={(event) => {
        const radio = event.currentTarget.control;
        if (!(radio instanceof HTMLInputElement)) return;

        // Native label activation scrolls to the visually hidden radio above the card.
        event.preventDefault();
        radio.focus({ preventScroll: true });
        radio.click();
      }}
    />
  );
}
