/************************
 * Made by [MR Ferry™]  *
 * on Januari 2027      *
 ************************/

import { afterEach, beforeEach, describe, expect, Mock, spyOn, test } from "bun:test";
import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { UserEvent } from "@testing-library/user-event";
import { setupUser } from "../../test/user.ts";
import { Base64Converter } from "./Base64Converter.tsx";

const choose = (user: UserEvent, name: string) => user.click(screen.getByRole("radio", { name }));

const typeText = (value: string) => fireEvent.change(document.querySelector("#base64Text")!, { target: { value } });

const result = () => document.querySelector("output")?.textContent;

const alertText = () => document.querySelector("[role=alert]")?.textContent;

const fileInput = () => document.querySelector<HTMLInputElement>("#base64File")!;

const fileNameInput = () => document.querySelector<HTMLInputElement>("#base64FileName")!;

const downloadButton = () => screen.getByText<HTMLButtonElement>("Download");

describe("Base64Converter", () => {
  let user: UserEvent;

  beforeEach(() => {
    user = setupUser();
    render(<Base64Converter />);
  });

  describe("text", () => {
    test("encodes the text by default", () => {
      typeText("Hello, World!");

      expect(result()).toBe("SGVsbG8sIFdvcmxkIQ==");
    });

    test("decodes the text in decode mode", async () => {
      await choose(user, "Decode");
      typeText("SGVsbG8sIFdvcmxkIQ==");

      expect(result()).toBe("Hello, World!");
    });

    test("shows an error instead of a result for invalid base64", async () => {
      await choose(user, "Decode");
      typeText("not base64!");

      expect(alertText()).toBe("Isinya bukan Base64 yang valid.");
      expect(result()).toBeUndefined();
    });

    test("shows no result without text", () => {
      expect(result()).toBeUndefined();
      expect(alertText()).toBeUndefined();
    });

    test("keeps the text after switching to file and back", async () => {
      typeText("a");

      await choose(user, "File");
      expect(document.querySelector("output")!.closest("[hidden]") === null).toBe(false);
      await choose(user, "Teks");

      expect(document.querySelector("output")!.closest("[hidden]") === null).toBe(true);
      expect(result()).toBe("YQ==");
    });
  });

  describe("file", () => {
    let createObjectURL: Mock<typeof URL.createObjectURL>;
    let click: Mock<() => void>;
    let downloads: { name: string; blob: Blob }[];

    beforeEach(async () => {
      downloads = [];
      createObjectURL = spyOn(URL, "createObjectURL").mockReturnValue("blob:result");
      click = spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (this: HTMLAnchorElement) {
        downloads.push({ name: this.download, blob: createObjectURL.mock.lastCall![0] as Blob });
      });
      await choose(user, "File");
    });

    afterEach(() => {
      createObjectURL.mockRestore();
      click.mockRestore();
    });

    test("cannot download before a file is chosen", () => {
      expect(downloadButton().disabled).toBe(true);
    });

    test("downloads the encoded file with the given name", async () => {
      await user.upload(fileInput(), new File(["Hello, World!"], "hello.txt"));
      await user.type(fileNameInput(), "result.b64");
      await user.click(downloadButton());

      await waitFor(() => expect(downloads.length).toBe(1));
      expect(downloads[0].name).toBe("result.b64");
      expect(await downloads[0].blob.text()).toBe("SGVsbG8sIFdvcmxkIQ==");
    });

    test("downloads the decoded file with a name from the upload when none is given", async () => {
      await choose(user, "Decode");
      await user.upload(fileInput(), new File(["SGVsbG8sIFdvcmxkIQ=="], "hello.md.txt"));
      expect(fileNameInput().placeholder).toBe("hello.md");
      await user.click(downloadButton());

      await waitFor(() => expect(downloads.length).toBe(1));
      expect(downloads[0].name).toBe("hello.md");
      expect(await downloads[0].blob.text()).toBe("Hello, World!");
    });

    test("shows an error instead of downloading invalid base64", async () => {
      await choose(user, "Decode");
      await user.upload(fileInput(), new File(["not base64!"], "a.txt"));
      await user.click(downloadButton());

      await waitFor(() => expect(alertText()).toBe("Isinya bukan Base64 yang valid."));
      expect(downloads.length).toBe(0);
      expect(downloadButton().disabled).toBe(false);
    });

    test("clears the error after choosing another file", async () => {
      await choose(user, "Decode");
      await user.upload(fileInput(), new File(["not base64!"], "a.txt"));
      await user.click(downloadButton());
      await waitFor(() => expect(alertText()).toBeTruthy());

      await user.upload(fileInput(), new File(["YQ=="], "b.txt"));

      expect(alertText()).toBeUndefined();
    });
  });
});
