class ProductTwo{
	
	int pId;
	String pName;
	float pPrice;
	float sPrice;
	String Company;
	int CStock;


	public void CheckProfitorLoss(){
		if(sPrice == pPrice){

		System.out.println("Here is no any profit or loss. both value are equal");
	  }

	}
	 

	public void CalculateProfit(){
	if(sPrice > pPrice){

	float profit = sPrice - pPrice;

	System.out.println("After one product Selling Total profit is: " + profit);

	} 

	}
	public void CalculateLoss(){
	
	if(pPrice > sPrice){

	float loss = pPrice - sPrice;

	System.out.println("After one product Selling Total loss is: " + loss);

	}

}

	public static void main(String[] args){

	ProductTwo myProduct = new ProductTwo();

	myProduct.pId = 101;
	myProduct.pName = "laptop";
	myProduct.pPrice = 50000;
	myProduct.sPrice = 60000;
	myProduct.Company ="DELL";
	myProduct.CStock = 10;

	myProduct.CalculateProfit();
	
	myProduct.CalculateLoss();

	
	ProductTwo newProduct = new ProductTwo();

	newProduct.pPrice = 80000;
	newProduct.sPrice = 50000;

	newProduct.CalculateProfit();
	newProduct.CalculateLoss();
	
	ProductTwo weProduct = new ProductTwo();

	weProduct.pPrice = 70000;
	weProduct.sPrice = 70000;

	weProduct.CalculateLoss();
	weProduct.CalculateProfit();
	weProduct.CheckProfitorLoss();
	

}

}
