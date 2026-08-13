class Car{
	String brand;
	String model;
	int year;

	void startEngine(){

	System.out.println("The Car " + brand + " " + model + " engine is Staring!");
	
	}

	void honkHorn(){

	System.out.println("Beep, Beep! The horn of the " +brand + " is Sounding");
}

	public static void main(String[] args){

	Car myCar = new Car();

	myCar.brand = "Honda";
	myCar.model = "Civic";
	myCar.year = 2022;


	myCar.startEngine();
	myCar.honkHorn();

	Car newCar = new Car();
	
	newCar.brand = "Toyota";
	newCar.model = "Corolla";
	newCar.year = 2020;

	newCar.startEngine();
	newCar.honkHorn();

}
}