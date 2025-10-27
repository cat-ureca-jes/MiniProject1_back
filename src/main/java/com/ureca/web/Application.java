package com.ureca.web;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.web.servlet.FilterRegistrationBean;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.PropertySource;

import com.ureca.web.security.JwtAuthFilter;
import com.ureca.web.security.SessionAuthFilter;

@SpringBootApplication
@PropertySource("classpath:config/secu.properties")
@Configuration
public class Application {

	public static void main(String[] args) {
		SpringApplication.run(Application.class, args);
	}
	
//	@Bean
//    public FilterRegistrationBean<SessionAuthFilter> sessionAuthFilterRegistration() {
//        FilterRegistrationBean<SessionAuthFilter> registration = new FilterRegistrationBean<>();
//        registration.setFilter(new SessionAuthFilter()); // 필터 인스턴스 생성 및 등록
//        registration.addUrlPatterns("/getPhones");       // 이 필터가 적용될 URL 패턴 지정
//        //registration.addUrlPatterns("/api/v1/*", "/secure/*"); // 예시 패턴, 필요에 따라 변경하세요.
//
//        // 필터의 순서를 지정할 수 있습니다. 숫자가 작을수록 먼저 실행됩니다.
//        // 다른 필터(예: CORS 필터 등)와의 순서를 고려하여 적절히 설정해야 합니다.
//        registration.setOrder(1); // 0부터 시작, 가장 먼저 실행되도록 설정하려면 더 작은 값을 줍니다.
//
//        registration.setName("sessionAuthFilter"); // 필터의 이름을 지정합니다.
//
//        return registration;
//    }
	
    @Bean
    public FilterRegistrationBean<JwtAuthFilter> jwtAuthFilterRegistration() {
        FilterRegistrationBean<JwtAuthFilter> registration = new FilterRegistrationBean<>();
        registration.setFilter(new JwtAuthFilter());
        
        registration.addUrlPatterns("/getPhones");       // 이 필터가 적용될 URL 패턴 지정  
        
        // 숫자가 작을수록 우선순위가 높습니다.
        registration.setOrder(0); // 가장 먼저 실행되도록 0으로 설정
        registration.setName("jwtAuthFilter");

        return registration;
    }

}
