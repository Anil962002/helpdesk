package com.helpdesk.helpdesk;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;

@SpringBootApplication
@EnableFeignClients
@EnableMethodSecurity
public class HelpDeskApplication {

    public static void main(String[] args) {

        SpringApplication.run(HelpDeskApplication.class, args);
    }
}







































//package com.helpdesk.helpdesk;
//
//import org.springframework.boot.SpringApplication;
//import org.springframework.boot.autoconfigure.SpringBootApplication;
//import org.springframework.cloud.openfeign.EnableFeignClients;  // ⭐ ADD THIS
//
//@SpringBootApplication
//@EnableFeignClients
//public class HelpDeskApplication {
//
//    public static void main(String[] args) {
//
//        SpringApplication.run(HelpDeskApplication.class, args);
//    }
//}