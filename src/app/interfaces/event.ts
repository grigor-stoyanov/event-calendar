export interface EventInterface{
    id:string;
    title:string;
    startDate:Date;
    longDescription:string;
    teaserImg:string;
    price:number|null;
    interested?:number;
    going?:number;
    category:string;
}