package main.java.com.apiautomation.ErrorAndLoggers;

public class AlertError extends Throwable {

    String errorMsg;
    int errorCode;
    String errName;
    String addtionalMsg;

    AlertError(String msg,int Code,String errName,String addtionalMsg){
    }

    public AlertError(AlertError error){
        super(error.errorMsg);
        this.errorMsg=error.errorMsg;
        this.errorCode=error.errorCode;
        errName=error.errName;
        addtionalMsg=error.addtionalMsg;
    }

    public String getErrorMsg(){
        return this.errorMsg;
    }

    public int getErrorCode(){
        return this.errorCode;
    }



}
