package com.empleados_service;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;


// @EnableFeignClients permite que Spring detecte  clientes Feign
@SpringBootApplication
@EnableFeignClients(basePackages = "com.empleados_service_feign")
public class EmpleadosServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(EmpleadosServiceApplication.class, args);
    }
}
