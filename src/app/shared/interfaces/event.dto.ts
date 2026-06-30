export interface EventDocumentDto {
  name: string;
  createTime: string;
  updateTime: string;
  fields: {
    title:           { stringValue: string };
    longDescription: { stringValue: string };
    teaserImg:       { stringValue: string };
    category:        { stringValue: string };
    startDate:       { stringValue: string };
    price:           { doubleValue: number } | { nullValue: null };
    interested?:     { integerValue: string };
    going?:          { integerValue: string };
  };
}

export interface EventListResponseDto {
  documents: EventDocumentDto[];
}
