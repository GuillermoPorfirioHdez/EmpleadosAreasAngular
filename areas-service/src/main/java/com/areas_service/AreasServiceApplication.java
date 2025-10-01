package com.areas_service;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;

@SpringBootApplication
@EnableFeignClients // Activa la posibilidad de usar Feign para comunicarse con otros microservicios
public class AreasServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(AreasServiceApplication.class, args);
    }
}
