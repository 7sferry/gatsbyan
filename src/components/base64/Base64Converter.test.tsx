/************************
 * Made by [MR Ferry™]  *
 * on Januari 2027      *
 ************************/

import { afterEach, beforeEach, describe, expect, Mock, spyOn, test } from "bun:test";
import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { UserEvent } from "@testing-library/user-event";
import { setupUser } from "../../test/user.ts";
import { convertTextWithPassword } from "../../utils/Base64.ts";
import { Base64Converter } from "./Base64Converter.tsx";

const choose = (user: UserEvent, name: string) => user.click(screen.getByRole("radio", { name }));

const typeText = (value: string) => fireEvent.change(document.querySelector("#base64Text")!, { target: { value } });

const typePassword = (value: string) =>
  fireEvent.change(document.querySelector("#base64Password")!, { target: { value } });

const WRONG_PASSWORD = "Password salah, atau datanya rusak atau tidak dienkripsi.";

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

  describe("password field", () => {
    const passwordInput = () => document.querySelector<HTMLInputElement>("#base64Password")!;

    test("hides the password by default", () => {
      expect(passwordInput().type).toBe("password");
    });

    test("shows and hides the password without changing it", async () => {
      typePassword("rahasia");

      await user.click(screen.getByRole("button", { name: "Tampilkan password" }));
      expect(passwordInput().type).toBe("text");
      expect(passwordInput().value).toBe("rahasia");

      await user.click(screen.getByRole("button", { name: "Sembunyikan password" }));
      expect(passwordInput().type).toBe("password");
      expect(passwordInput().value).toBe("rahasia");
    });
  });

  describe("text with a password", () => {
    test("encrypts the text before encoding", async () => {
      typePassword("rahasia");
      typeText("Hello, World!");

      await waitFor(() => expect(result()).toBeTruthy(), { timeout: 5000 });
      expect(await convertTextWithPassword(result()!, "decode", "rahasia")).toBe("Hello, World!");
    });

    test("decrypts the text after decoding", async () => {
      const base64 = await convertTextWithPassword("Hello, World!", "encode", "rahasia");
      await choose(user, "Decode");
      typePassword("rahasia");
      typeText(base64);

      await waitFor(() => expect(result()).toBe("Hello, World!"), { timeout: 5000 });
    });

    test("shows an error for a wrong password", async () => {
      const base64 = await convertTextWithPassword("Hello, World!", "encode", "rahasia");
      await choose(user, "Decode");
      typePassword("salah");
      typeText(base64);

      await waitFor(() => expect(alertText()).toBe(WRONG_PASSWORD), { timeout: 5000 });
      expect(result()).toBeUndefined();
    });

    test("hides the result of an earlier password", async () => {
      typePassword("rahasia");
      typeText("Hello, World!");
      await waitFor(() => expect(result()).toBeTruthy(), { timeout: 5000 });

      typePassword("rahasia 2");

      expect(result()).toBeUndefined();
      expect(document.querySelector("[role=status]")?.textContent).toBe("Memproses...");
    });

    test("goes back to plain base64 once the password is cleared", () => {
      typePassword("rahasia");
      typeText("a");
      typePassword("");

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

    test("downloads the file encrypted with the password", async () => {
      typePassword("rahasia");
      await user.upload(fileInput(), new File(["Hello, World!"], "hello.txt"));
      await user.click(downloadButton());

      await waitFor(() => expect(downloads.length).toBe(1), { timeout: 5000 });
      expect(await convertTextWithPassword(await downloads[0].blob.text(), "decode", "rahasia")).toBe("Hello, World!");
    });

    test("shows an error until the wrong password is changed", async () => {
      const base64 = await convertTextWithPassword("Hello, World!", "encode", "rahasia");
      await choose(user, "Decode");
      typePassword("salah");
      await user.upload(fileInput(), new File([base64], "hello.txt"));
      await user.click(downloadButton());

      await waitFor(() => expect(alertText()).toBe(WRONG_PASSWORD), { timeout: 5000 });
      expect(downloads.length).toBe(0);
      typePassword("rahasia");

      expect(alertText()).toBeUndefined();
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
