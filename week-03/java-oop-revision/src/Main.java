import java.util.*;


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);


        ArrayList<Employee> empArrayList = new ArrayList<>();
        empArrayList.add(new Employee(101, "Vijay", 45000));
        empArrayList.add(new Employee(102, "Arun", 55000));
        empArrayList.add(new Employee(103, "Karthik", 60000));


        int i=0;
        while (i != 7) {
            System.out.println("\n1. Add Employee\n" +
                    "2. View Employees\n" +
                    "3. Search Employee\n" +
                    "4. Update Salary\n" +
                    "5. Delete Employee\n" +
                    "6. Total Salary\n" +
                    "7. Exit");
            System.out.println("Enter Your Choice: ");
            i= sc.nextInt();
            switch (i){
                case 1:
                    try {
                        System.out.print("Enter ID, Name, Salary: ");
                        int id1 = sc.nextInt();
                        boolean f1 = false;
                        for (Employee emp : empArrayList) {
                            if (id1 == emp.getId()) {
                                System.out.println("Employee Id Occupied");
                                f1 = true;
                                emp.display();
                                break;
                            }
                        }

                        if (!f1) {
                            empArrayList.add(new Employee(id1, sc.next(), sc.nextDouble()));
                        }
                    }catch (IllegalArgumentException e){
                        System.out.println(e.getMessage());
                    }

                    break;

                case 2:
                    for (Employee emp : empArrayList) {
                        emp.display();
                    }
                    break;

                case 3:
                    System.out.println("Enter ID:");
                    int id2= sc.nextInt();
                    boolean f2=false;
                    for (Employee emp : empArrayList) {
                        if (id2 == emp.getId()) {
                            System.out.println("Employee Found");
                            f2 = true;
                            emp.display();
                            break;
                        }
                    }

                    if(!f2){
                    System.out.println("Employee Not Found");
                }
                    break;

                case 4:
                    System.out.println("Enter ID:");
                    int id3= sc.nextInt();
                    boolean f3=false;
                    for (Employee emp : empArrayList) {
                        if(id3==emp.getId()){
                            System.out.println("Employee Found\n\n");
                            emp.display();
                            System.out.println("Enter updated Salary: ");
                            emp.setSalary(sc.nextDouble());
                            f3=true;
                            break;
                        }
                    }
                    if(!f3){
                        System.out.println("Employee Not Found");
                    }
                    break;

                case 5:
                    System.out.println("Enter ID");
                    int id4=sc.nextInt();
                    boolean rmv = empArrayList.removeIf(empy -> empy.getId() == id4);
                    if (!rmv) {
                        System.out.println("Employee not found");
                    } else {
                        System.out.println("Employee deleted successfully");
                    }
                    break;

                case 6:
                    double tot = 0;
                    for (Employee emp : empArrayList) {
                        tot += emp.getSalary();
                    }
                    System.out.println("Total Salary: " + tot);
                    break;

                case 7:
                    System.out.println("Exiting .......!");
                    break;

                default:
                    System.out.println("Invalid Choice");
                    break;

            }



        }
    }
}
