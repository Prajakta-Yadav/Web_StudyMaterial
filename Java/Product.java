class Product{
	
	int pId;
	String pName;
	float pPrice;
	float sPrice;
	String Company;
	int CStock;


	public void CheckProfitorLoss(){
		if(sPrice <=0){
		System.out.println("loss is "+ pPrice);
	  }

	  else if(pPrice <=0){
		System.out.println("profit is " + sPrice);
	  }

	  else{
		System.out.println("Here is no any profit or loss. both value are equal");
	  }

	}
	 

	public void CalculateProfit(){
	if(sPrice > pPrice && pPrice <= 0){

	float profit = sPrice - pPrice;

	System.out.println("After one product Selling Total profit is: " + profit);

	} 
	else{
		System.out.println("profit is "+ sPrice);
	}

	}
	public void CalculateLoss(){
	
	if(pPrice > sPrice && sPrice <=0){

	float loss = pPrice - sPrice;

	System.out.println("After one product Selling Total loss is: " + loss);

	}

	else{
		System.out.println("loss is " + pPrice);
	}
	
}

	public static void main(String[] args){

	Product myProduct = new Product();

	myProduct.pId = 101;
	myProduct.pName = "laptop";
	myProduct.pPrice = -50000;
	myProduct.sPrice = 60000;
	myProduct.Company ="DELL";
	myProduct.CStock = 10;

	myProduct.CalculateProfit();
	
	myProduct.CalculateLoss();

	
	Product newProduct = new Product();

	newProduct.pPrice = 80000;
	newProduct.sPrice = 50000;

	newProduct.CalculateProfit();
	newProduct.CalculateLoss();
	
	Product weProduct = new Product();

	weProduct.pPrice = 70000;
	weProduct.sPrice = -70000;

	weProduct.CalculateLoss();
	weProduct.CalculateProfit();
	weProduct.CheckProfitorLoss();
	

}

}
