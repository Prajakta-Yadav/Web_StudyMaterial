class Product{
	
	int pId;
	String pName;
	float pPrice;
	float sPrice;
	String Company;
	int CStock;

	


}

class StockEntry extends Product{

	void CalculateProfit(){
	
	float profit = sPrice - pPrice;

	System.out.println("After one product Selling Total profit is: " + profit);

	}

	public static void main(String[] args){

	Product myproduct = new StockEntry();
	myProduct.pId = 101;
	myProduct.pName = "laptop";
	myProduct.pPrice = 50000;
	myProduct.sPrice = 60000;
	myProduct.Company ="DELL";
	myProduct.CStock = 10;

	myProduct.CalculateProfit();
	
}
}
