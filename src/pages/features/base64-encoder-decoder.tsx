/************************
 * Made by [MR Ferry™]  *
 * on Januari 2027      *
 ************************/

import React from "react";
import { graphql, HeadProps, useStaticQuery } from "gatsby";
import CustomPageContainer from "../../components/CustomPageContainer.tsx";
import Seo from "../../components/Seo.tsx";
import { Base64Converter } from "../../components/base64/Base64Converter.tsx";
import { CustomPostAttr } from "../../types/DataTypes.ts";

const pageContext: CustomPostAttr = {
  title: "Base64 Encoder Decoder",
  description: "Base64 Encoder dan Decoder online. Encode dan decode teks atau file langsung di browser tanpa server",
  publishDate: "2027-01-01",
  lang: "id",
};

const Base64EncoderDecoder = () => {
  const { site } = useStaticQuery(graphql`
    query Base64PageSite {
      site {
        siteMetadata {
          repo
        }
      }
    }
  `);

  return (
    <CustomPageContainer site={site.siteMetadata} customPost={pageContext}>
      <p>
        Encode dan decode Base64 untuk teks maupun file. Semua proses berjalan di browser, jadi teks dan file tidak akan
        dikirim ke server. Isi password kalau hasilnya perlu dienkripsi.
      </p>
      <Base64Converter />
    </CustomPageContainer>
  );
};

export async function config() {
  return () => {
    return {
      defer: true,
    };
  };
}

export default Base64EncoderDecoder;

export function Head({ location }: HeadProps) {
  return <Seo title={pageContext.title} description={pageContext.description} path={location?.pathname} />;
}
