import {IGatsbyImageData} from "gatsby-plugin-image";
import React, {ChangeEventHandler} from "react";

export enum UnitType {
  LOT,
  UNIT,
}

export class StockData {
  readonly stockName?: string;
  readonly currentUnitPrice?: number;
  readonly averagePrice?: number;
  readonly totalLot: number = 0;
  readonly monthlyInvestTarget?: number;
  readonly sinceYear?: number;
  readonly sinceMonth?: string;
  readonly unitType?: UnitType;
}

export interface StockCacheInputProps {
  readonly stockCacheValueByName: Map<string, StockData>;
  readonly stockName: string;
}

export interface AllContentfulBlogPost {
  readonly allContentfulBlogPost: {
    readonly nodes: Array<{
      readonly tags: Array<string>;
      readonly slug: string;
    }>;
  };
}

export interface CustomSiteAttr {
  readonly url: string;
  readonly repo: string;
}

export interface BioAttr {
  readonly author: string;
  readonly tagline: string;
  readonly photo: IGatsbyImageData;
}

export interface TaglineAttr {
  readonly tagline: string;
}

export interface LeftSidebarAttr {
  readonly photo: {};
  readonly author: string;
  readonly tagline: string;
}

export interface ContactsAttr {
  readonly name: string;
  readonly icon: IconElement;
  readonly url: string;
  readonly color: string;
}

export interface CustomPostAttr {
  readonly title: string;
  readonly description: string;
  readonly publishDate: string;
  readonly lang: string;
  readonly image?: string | null;
}

export interface SeoAttr {
  readonly title: string;
  readonly path?: string;
  readonly description?: string;
  readonly noIndex?: boolean;
}

export interface SeoPostAttr {
  readonly description: string;
  readonly lang: string;
  readonly title: string;
  readonly image: string;
  readonly path: string;
  readonly publishDate: string;
  readonly tags: string[];
  readonly timeToRead: string;
}

export interface CommaSeparatedLinkedPostTagsAttr {
  readonly tags: string[];
}

export interface BlogPostHeroImage {
  readonly original: IGatsbyImageData;
  readonly phone: IGatsbyImageData;
  readonly ipad: IGatsbyImageData;
  readonly laptop: IGatsbyImageData;
  readonly title: string;
  readonly file: {
    readonly url: string;
  };
}

export interface ContentfulBlogPost {
  readonly title: string;
  readonly publishDate: string;
  readonly updatedAt: string;
  readonly sys: {
    readonly revision: number;
  };
  readonly lang: string;
  readonly body: {
    readonly childMarkdownRemark: {
      readonly html: string;
      readonly timeToRead: number;
    };
  };
  readonly description: {
    readonly description: string;
  };
  readonly heroImage: BlogPostHeroImage;
  readonly tags: Array<string>;
  readonly slug: string;
}

export interface BlogPostProp {
  readonly data: {
    readonly contentfulBlogPost: ContentfulBlogPost;
    readonly site: {
      readonly siteMetadata: {
        readonly siteUrl: string;
        readonly repo: string;
        readonly realName: string;
      };
    };
  };
  readonly location: {
    readonly pathname: string;
  };
}

export interface SocialAttr {
  readonly contacts: ContactsAttr[];
}

export interface HeaderAttr {
  readonly siteTitle: string;
}

export interface CommentAttr {
  readonly repo: string;
}

export interface TagsData {
  readonly allContentfulBlogPost: {
    readonly tags: Array<string>;
  };
}

export interface CustomPageProp {
  readonly customPost: CustomPostAttr;
  readonly site: CustomSiteAttr;
}

export interface PaginationAttr {
  readonly totalPageCount: number;
  readonly currentPage: number;
  readonly url: string;
  readonly refine?: (page: number) => void;
}

export interface AnalyticsData {
  readonly allPageViews: {
    readonly nodes: Array<{
      path: string;
      totalCount: number;
    }>;
  };
  readonly allContentfulBlogPost: {
    readonly nodes: Array<{
      readonly slug: string;
      readonly title: string;
    }>;
  };
}

export interface TrendingReport {
  readonly path: string;
  readonly value: number;
}

export interface TrendingNode {
  readonly path: string;
  readonly title: string;
}

export interface TrendingPageAttr {
  readonly trendingNodes: TrendingNode[];
}

export interface MostViewedNode {
  readonly path: string;
  readonly title: string;
}

export interface MostViewedAttr {
  readonly mostViewedNodes: MostViewedNode[];
}

export interface RightSidebarAttr {
  readonly mostViewedNodes: MostViewedNode[];
  readonly featuredNodes: Array<{
    readonly slug: string;
    readonly title: string;
  }>;
  readonly trendingNodes: TrendingNode[];
}

export interface FeaturedPageAttr {
  readonly featuredNodes: Array<{
    readonly slug: string;
    readonly title: string;
  }>;
}

export interface IndexHeroImage {
  readonly original: IGatsbyImageData;
  readonly phone: IGatsbyImageData;
  readonly ipad: IGatsbyImageData;
  readonly laptop: IGatsbyImageData;
  readonly title: string;
}

export interface IndexData extends IndexHeroImage {
  readonly allContentfulBlogPost: {
    readonly nodes: Array<{
      readonly slug: string;
      readonly body: {
        readonly childMarkdownRemark: {
          readonly timeToRead: number;
          readonly excerpt: string;
        };
      };
      readonly tags: Array<string>;
      readonly title: string;
      readonly publishDate: string;
      readonly heroImage: IndexHeroImage;
      readonly id: string;
    }>;
    readonly pageInfo: {
      readonly hasNextPage: boolean;
      readonly hasPreviousPage: boolean;
      readonly perPage: number;
      readonly currentPage: number;
      readonly pageCount: number;
      readonly itemCount: number;
    };
  };
  readonly site: {
    readonly siteMetadata: {
      readonly siteUrl: string;
    };
  };
}

export interface PagingLinkAttr {
  readonly disabled: boolean;
  readonly className: string;
  readonly pageNo: number | null;
  readonly onClick?: React.MouseEventHandler;
  readonly text: string;
}

export interface MenuAttr {
  readonly link: string;
  readonly icon: IconElement;
  readonly text: string;
  readonly title: string;
}

export interface FeaturedPageData {
  readonly allContentfulBlogPost: {
    readonly nodes: Array<{
      readonly slug: string;
      readonly title: string;
    }>;
  };
}

export interface IndexContextProp {
  readonly limit: number;
  readonly skip: number;
  readonly tag: string;
  readonly kebabTag: string;
}

export interface ArchiveNode {
  readonly slug: string;
  readonly title: string;
  readonly publishDate: string;
}

export interface IndexProp {
  readonly data: IndexData;
  readonly pageContext: IndexContextProp;
}

export interface ArchiveContainerProps {
  readonly posts: ArchiveNode[];
}

export interface ArchiveAttr {
  readonly allContentfulBlogPost: {
    readonly nodes: ArchiveNode[];
  };
}

export interface ArchiveState {
  readonly activeYear: Array<string>;
  readonly activeMonth: Array<string>;
  readonly firstOpen: boolean;
}

export interface DateArchive {
  readonly date: string;
  readonly archiveNodes: Array<ArchiveNode>;
}

export interface AlgoliaData {
  readonly data: {
    readonly allContentfulBlogPost: {
      readonly nodes: Array<AlgoliaNode>;
    };
  };
}

export interface AlgoliaNode {
  readonly id: string;
  readonly title: string;
  readonly slug: string;
  readonly body: {
    readonly childMarkdownRemark: AlgoliaChildMarkdownRemark;
  };
}

export interface AlgoliaNodeResult {
  readonly id: string;
  readonly title: string;
  readonly slug: string;
  readonly excerpt: string;
}

export interface AlgoliaChildMarkdownRemark {
  readonly excerpt: string;
  readonly internal: ContentDigest;
}

export interface ContentDigest {
  readonly contentDigest: string;
}

export interface FlattenAlgoliaNode {
  readonly id: string;
  readonly title: string;
  readonly slug: string;
  readonly excerpt: string;
  readonly internal: ContentDigest;
}

export interface PaginationProp {
  readonly previousPage: number;
  readonly nextPage: number;
  readonly pageStart: number;
  readonly pageLimit: number;
}

export interface StockNameProps {
  onChange: ChangeEventHandler<HTMLInputElement>;
  stockName: string;
  stockCacheValueByName: Map<string, StockData>;
}

export interface SiteConfig {
  readonly url: string;
  readonly repo: string;
  readonly title: string;
  readonly tagline: string;
  readonly description: string;
  readonly publishDate: string;
  readonly updatedAt: string;
  readonly copyright: string;
  readonly author: AuthorConfig;
}

export interface AuthorConfig {
  readonly name: string;
  readonly realName: string;
}

export interface IconProps {
  readonly size?: number;
  readonly color?: string;
  readonly title?: string;
}

export type IconElement = (props: IconProps) => React.JSX.Element;

export interface MySvgProps {
  readonly size?: number;
  readonly color?: string;
  readonly title?: string;
  readonly path: string;
  readonly viewBox: string;
}

export interface SeoParams {
  readonly title: string;
  readonly description?: string;
  readonly path?: string;
  readonly image?: string;
  readonly date?: string;
}

export interface SeoMetadata {
  readonly title: string;
  readonly description: string;
  readonly author: string;
  readonly realName: string;
  readonly siteUrl: string;
}

export interface SeoSchemaData {
  readonly "@context": string;
  readonly "@type": string;
  readonly name: string;
  readonly alternateName: string[];
  readonly mainEntity: {
    readonly "@type": string;
    readonly "@id": string;
    readonly name: string;
    readonly url: string;
    readonly jobTitle: string;
    readonly knowsAbout: string[];
    readonly image: {
      "@type": string;
      "@id": string;
      width: number;
      height: number;
      url: string;
    };
    readonly sameAs: string[];
  };
  readonly description: string;
  readonly dateCreated: string;
  readonly dateModified: string;
  readonly url: string;
  readonly "@id": string;
}

export interface WebSiteSchemaData {
  readonly "@context": string;
  readonly "@type": string;
  readonly "@id": string;
  readonly name: string;
  readonly alternateName: string[];
  readonly url: string;
}

type Publisher = {
  readonly "@type": string;
  readonly name: string;
  readonly "@id": string;
  readonly url: string;
  readonly logo: {
    readonly "@type": string;
    readonly width: number;
    readonly height: number;
    readonly url: string;
    readonly "@id": string;
  };
};

type BreadrumbItem = {
  readonly "@type": string;
  readonly position: number;
  readonly name: string;
  readonly item: string;
};

type Breadcrumb = {
  readonly "@type": string;
  readonly "@id": string;
  readonly name: string;
  readonly itemListElement: BreadrumbItem[];
};

type ImageSeoSchema = {
  readonly "@type": string;
  readonly "@id": string;
  readonly width?: number;
  readonly height?: number;
  readonly url: string;
};

type AboutSeoSchema = {
  readonly "@type": string;
  readonly name: string;
};

export interface SeoPostSchemaData {
  readonly "@context": string;
  readonly "@type": string;
  readonly headline: string;
  readonly name: string;
  readonly author: {
    readonly "@type": string;
    readonly "@id": string;
    readonly name: string;
    readonly url: string;
    readonly description: string;
    readonly jobTitle: string;
    readonly knowsAbout: string[];
    readonly image: ImageSeoSchema;
    readonly sameAs: string[];
  };
  readonly publisher: Publisher;
  readonly datePublished: string;
  readonly dateModified: string;
  readonly articleSection: string[];
  readonly about: AboutSeoSchema[];
  readonly image: string[];
  readonly description: string;
  readonly url: string;
  readonly "@id": string;
  readonly mainEntityOfPage: string;
}

export interface SeoData {
  readonly metadata: SeoMetadata;
  readonly metaDescription: string;
  readonly metaImage: string;
  readonly metaImageLarge: string;
  readonly metaUrl: string;
  readonly name: string;
  readonly schemaDataJson: string;
  readonly title: string;
}

export type AnalyticsEventName = "page_view" | "scroll" | "user_engagement";

export interface AnalyticsEvent {
  readonly name: AnalyticsEventName;
  readonly path: string;
  readonly title?: string;
  readonly referrer?: string;
  readonly clientId: string;
  readonly sessionId: string;
  readonly engagementMs: number;
  readonly language?: string;
  readonly screen?: string;
}

export type Base64Mode = "encode" | "decode";

export type Base64Source = "text" | "file";

export interface Base64Options {
  readonly mode: Base64Mode;
  readonly password: string;
}
