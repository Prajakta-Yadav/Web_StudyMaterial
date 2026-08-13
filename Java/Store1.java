public class Store1 {
  // instance fields
  public String productType;
  public double price;
    
  public String toString(){
    return "This store sells " + productType + " at a price of " + price + ".";
  }
  // constructor method
  public Store(String product, double initialPrice) {
    productType = product;
    price = initialPrice;
  }

public static void main(String[] args) {
    Store lemonadeStand = new Store("Lemonade", 3.75);
    Store cookieShop = new Store("Cookies", 5);

    System.out.println(lemonadeStand);
    System.out.println(cookieShop);
  }
  
}