import { describe, expect, it } from "vitest";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "./utils";

const classes = (value: string) => value.split(" ");

describe("cn", () => {
	it("merges class names", () => {
		expect(cn("a", "b")).toBe("a b");
	});

	it("resolves tailwind conflicts, last wins", () => {
		expect(cn("p-2", "p-4")).toBe("p-4");
	});

	it("handles conditionals", () => {
		expect(cn("a", false && "b", undefined, "c")).toBe("a c");
	});

	it("flattens arrays and keeps truthy object keys", () => {
		expect(
			cn(["px-2", ["py-1", null]], {
				"bg-secondary": true,
				"bg-background": false,
			}),
		).toBe("px-2 py-1 bg-secondary");
	});

	it("lets a className override a button size's height, padding and font size", () => {
		const merged = classes(
			cn(
				buttonVariants({
					variant: "secondary",
					size: "sm",
					className: "h-6 px-2 text-xs",
				}),
			),
		);

		expect(merged).toEqual(expect.arrayContaining(["h-6", "px-2", "text-xs"]));
		expect(merged).not.toContain("h-7");
		expect(merged).not.toContain("px-2.5");
		expect(merged).not.toContain("text-sm");
		expect(merged).not.toContain("text-[0.8rem]");
	});

	it("keeps variant-prefixed utilities apart from their base utility", () => {
		expect(
			cn("bg-secondary hover:bg-muted dark:bg-input/30", "bg-background"),
		).toBe("hover:bg-muted dark:bg-input/30 bg-background");
	});

	it("replaces a width or size set by a component with the caller's", () => {
		expect(cn("flex w-fit items-center", "w-full")).toBe(
			"flex items-center w-full",
		);
		expect(cn("size-full", "size-8 shrink-0")).toBe("size-8 shrink-0");
	});

	it("keeps a padding axis that comes after the shorthand", () => {
		expect(cn("rounded-md border p-2 px-4")).toBe("rounded-md border p-2 px-4");
	});
});
