// export class Product {
//     constructor(public sku:string,
//                 public name:string,
//                 public description:string,
//                 public unitPrice:number,
//                 public imageUrl:string,
//                 public active:boolean,
//                 public unitsStock:number,
//                 public dateCreated:Date,
//                 public lastUpdated:Date
//      ){

//     }
// }


export class Product {
  constructor(
    public sku: string = '',
    public name: string = '',
    public description: string = '',
    public unitPrice: number = 0,
    public imageUrl: string = '',
    public active: boolean = true,
    public unitsStock: number = 0,
    public dateCreated: Date = new Date(),
    public lastUpdated: Date = new Date()
  ) {}
}
