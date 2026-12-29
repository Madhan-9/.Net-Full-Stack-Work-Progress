class User
{
    private string name;
    public string Name // read-write
    {
        get{return name;}
        set{name=value;}
    }
    private string email;
    public string Email {get;set;} // Auto-Implements

    private const string userName="user@123";
    public string UserName // read-only 
    {
        get
        {
         return userName;   
        }
    }

    private string password;

    public string Password //write-only 
    {
        get{ return password;}
        set{password=value;}
    }

    private string address;

    public string Address{get;init;}  
    private string state;
    public string State{get;init;}  //initialized only using constructor

private int salary;
private int bonus;

public int totalSalatry=>salary+bonus;// computed


    public User(string address, string state, int salary, int bonus)
    {
        Address = address;
        State = state;
        this.bonus=bonus;
        this.salary=salary;
    }
}