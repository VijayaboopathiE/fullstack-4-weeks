import java.util.*;


public class Employee {
    private int id;
    private String name;
    private double salary;

    public Employee(int id, String name, double salary) {
        this.id = id;
        this.name = name;

            if (salary < 1) {
                throw new IllegalArgumentException("Salary must be at least 1");
            } else {
                this.salary = salary;
            }
    }


    public void setSalary(double salary1){
        if(salary1>=1){
            salary=salary1;
            System.out.println("Salary Updated");

        }
        else{
            System.out.println("Salary must be at least 1");
        }

    }


    public int getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public double getSalary() {
        return salary;
    }


    public void display(){
        System.out.println("ID: "+id+" Name: "+name+" Salary: "+salary);
    }
}
