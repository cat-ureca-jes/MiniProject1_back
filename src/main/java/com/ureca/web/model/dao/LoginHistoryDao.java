package com.ureca.web.model.dao;

import org.apache.ibatis.annotations.Mapper;

import com.ureca.web.model.dto.LoginHistory;

@Mapper
public interface LoginHistoryDao {

 
    int insertSecurity(LoginHistory loginHistory);

    int updateSecurity(LoginHistory loginHistory);

    LoginHistory checkSecurity(String userId);
    
}