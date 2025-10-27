package com.ureca.web.model.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Date; 

@Data
@NoArgsConstructor
@AllArgsConstructor
public class LoginHistory {
	private String userId;
	private Date lastFailedLogin;   
	private Date lastSuccessedLogin; 
	private int retry;
	private String clientIp;
}