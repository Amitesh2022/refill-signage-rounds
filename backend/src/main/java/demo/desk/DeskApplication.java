package demo.desk;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import java.time.LocalDate;
@SpringBootApplication
public class DeskApplication {
 public static void main(String[] args) { SpringApplication.run(DeskApplication.class,args); }
 @Bean CommandLineRunner seed(DeskRepository repo) {
  return args -> { if (repo.all().isEmpty()) {
  repo.insert("1",new DeskRecord.Input("Marsh square winter notices","Square team","Public square","Planned","REFILL-17",LocalDate.now().plusDays(2),"Check the winter notice against the public opening information.",1,3));
  repo.insert("2",new DeskRecord.Input("Linden park west entrance","Park reception","Park entrance","Walking","REFILL-18",LocalDate.now().plusDays(6),"The footpath arrow still points toward the old access gate.",2,4));
  repo.insert("3",new DeskRecord.Input("Market partner window trail","Market liaison","Partner venue","Verified","REFILL-19",LocalDate.now().plusDays(10),"Walked the route and corrected the sign at the alternate entrance.",3,3));
  repo.insert("4",new DeskRecord.Input("Canal steps refill arrows","Wayfinding crew","Public square","Planned","REFILL-21",LocalDate.now().plusDays(14),"Confirm the canal steps sign matches the pedestrian route.",1,2));
  repo.insert("5",new DeskRecord.Input("Hill garden access sign","Garden caretaker","Park entrance","Walking","REFILL-22",LocalDate.now().plusDays(18),"Ask the park team to review the arrow near the side entrance.",2,3));
  repo.insert("6",new DeskRecord.Input("Library lane window stickers","Library partners","Partner venue","Verified","REFILL-23",LocalDate.now().plusDays(22),"The partner confirmed both window stickers are in the right place.",4,4));
  }};
 }
}
